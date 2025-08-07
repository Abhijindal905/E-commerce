from django.shortcuts import render, redirect
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth import authenticate,login
from rest_framework import status
from .models import *
from .serializers import *
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import permission_classes
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User
import random
from django.core.mail import send_mail
from new import settings


# Create your views here.


otp_store = {}

@api_view(['POST'])
def send_otp(request):
    email = request.data.get('email')

    if not email:
        return Response({"error": "Email required"}, status=400)

    otp = random.randint(100000, 999999)
    otp_store[email] = str(otp)

    send_mail(
        subject='Your OTP for Registration',
        message=f'Your OTP is: {otp}',
        from_email='your_email@example.com',
        recipient_list=[email],
        fail_silently=False,
    )

    return Response({"message": "OTP sent"})

@api_view(['POST'])
def register(request):
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')
    entered_otp = request.data.get('otp')

    if not username or not email or not password or not entered_otp:
        return Response({"error": "All fields required"}, status=400)

    real_otp = otp_store.get(email)
    if real_otp != entered_otp:
        return Response({"error": "Invalid OTP"}, status=400)

    if User.objects.filter(username=username).exists():
        return Response({"error": "Username already taken"}, status=400)

    user = User(username=username, email=email)
    user.set_password(password)
    user.save()

    del otp_store[email]

    return Response({"details": "Registered Successfully"}, status=status.HTTP_201_CREATED)




@api_view(['POST'])
def login(request):
    username = request.data.get('username')
    password = request.data.get('password')

    if not username or not password:
        return Response({"error": "All Fields Are Required"}, status=status.HTTP_400_BAD_REQUEST)
    
    user = authenticate(username=username, password=password)

    print(user.email)
    
    if user is not None:
        refresh = RefreshToken.for_user(user)
        return Response({
            "message": "Login successful",
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "username": user.username,
            "email": user.email
        }, status=status.HTTP_200_OK)
    else:
        return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)





def home(request):
    return render(request, 'home.html')





@api_view(['GET'])
def products(request):
    data = Product.objects.all()
    if not data.exists():
        return Response({"details": "No Products Found"}, status=status.HTTP_200_OK)
    
    serializer = ProductSerializer(data, many=True)
    return Response({"details": serializer.data}, status=status.HTTP_200_OK)





@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_cart(request):
    product_id = request.data.get('product_id')
    quantity = request.data.get('quantity', 1)

    print(product_id) 

    try:
        product = Product.objects.get(id=product_id)
        cart_item, created = Cart.objects.get_or_create(user = request.user, product=product)
        if not created:
            cart_item.quantity += int(quantity)
        else:
            cart_item.quantity = int(quantity)

        cart_item.save()
        return Response({"message": "Product added to cart"}, status=200)

    except Product.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)
    





@api_view(['GET'])
@permission_classes([IsAuthenticated])
def cart_products(request):
    products = Cart.objects.filter(user = request.user)

    if not products.exists():
        return Response({"details": []}, status=status.HTTP_200_OK)
    
    serializer = CartSerializer(products, many=True)
    return Response({"details": serializer.data}, status=status.HTTP_200_OK)





@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def remove_from_cart(request):
    try:
        # Manually decode the JSON body
        product_id = request.data.get('product_id')

        if not product_id:
            return Response({'error': 'Product ID is required'}, status=400)

        # Delete the cart item for the user
        cart_item = Cart.objects.get(user=request.user, product_id=product_id)
        cart_item.delete()

        return Response({'message': 'Item removed from cart'}, status=200)

    except Cart.DoesNotExist:
        return Response({'error': 'Item not found in cart'}, status=404)
    except Exception as e:
        return Response({'error': str(e)}, status=500)
    






@api_view(['POST'])
@permission_classes([IsAuthenticated])
def update_quantity(request):
    cart_item_id = request.data.get("cart_item_id")
    new_quantity = request.data.get("quantity")

    try:
        cart_item = Cart.objects.get(user = request.user, id=cart_item_id)
        if new_quantity <= 0:
            cart_item.delete()

        else:
            cart_item.quantity = new_quantity
            cart_item.save()

        return Response({"message": "Quantity updated"}, status=200)
    except Cart.DoesNotExist:
        return Response({"error": "Item not found"}, status=404)
    




@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_account(request):
    user = request.user
    user.delete()
    return Response({"message": "User account deleted successfully."}, status=status.HTTP_200_OK)




@api_view(["POST"])
def send_order_email(request):
    data = request.data
    email = data.get('email')
    cart = data.get('cart', [])
    total_price = data.get('totalPrice')
    payment_method = data.get('paymentMethod')
    address = data.get('address', 'N/A')

    try:
        items = "\n".join([
            f"{item['product'].get('name', 'Unnamed Product')} (x{item.get('quantity', 1)}) - ₹{item['product'].get('price', 'N/A')}"
            for item in cart
        ])


        subject = "🧾 Order Confirmation - Thank You for Your Purchase!"
        message = f"""
Dear Customer,

Thank you for your order. Here are your order details:

🛍 Items:
{items}

💰 Total Price: ₹{total_price}
📦 Payment Method: {payment_method}
🏠 Delivery Address:
{address}
We hope you enjoy your purchase!

Regards,
E-commerce Store Team
"""

        send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [email])

        return Response({"success": True, "message": "Order confirmation email sent.xq"})

    except Exception as e:
        print("Error sending email:", e)
        return Response({"success": False, "error": str(e)}, status=500)
