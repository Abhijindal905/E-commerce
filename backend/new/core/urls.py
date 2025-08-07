from django.urls import path
from .views import *


urlpatterns = [
    path('register/', register, name='register'),
    path('send-otp/', send_otp, name='send-otp'),
    path('login/', login, name='login'),
    path('products/', products, name='products'),
    path('add_to_cart/', add_to_cart, name='add_to_cart'),
    path('cart_products/', cart_products, name='cart_products'),
    path('remove_from_cart/', remove_from_cart, name='delete_from_cart'),
    path('update_quantity/', update_quantity, name='update_quantity'),
    path('delete_account/', delete_account, name='delete_account'),
    path('send-order-email/', send_order_email),
]
    