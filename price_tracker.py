import requests
from bs4 import BeautifulSoup
import smtplib
import time

# --------- CONFIGURATION ---------
URL = "https://amzn.in/d/3GksiFv"
YOUR_EMAIL = "abhishree.singhal@gmail.com"
YOUR_APP_PASSWORD = "xvbo fdtk gxqy kdms"
TO_EMAIL = "abhishree.singhal@gmail.com"
DESIRED_PRICE = 40000  # Jo price aapko chahiye

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
}

# --------- FUNCTION TO CHECK PRICE ---------
def check_price():
    response = requests.get(URL, headers=headers)
    soup = BeautifulSoup(response.content, "html.parser")
    
    # Updated price selector for Amazon India
    price_tag = soup.find("span", {"class": "a-price-whole"})
    if not price_tag:
        print("Price not found. Check the product page or selector.")
        return
    
    price = price_tag.text.strip().replace("₹", "").replace(",", "")
    price = float(price)
    print(f"Current Price: ₹{price}")

    if price <= DESIRED_PRICE:
        send_email(price)

# --------- FUNCTION TO SEND EMAIL ---------
def send_email(price):
    subject = "Amazon Price Alert!"
    body = f"Price dropped to ₹{price}!\nCheck the link: {URL}"
    msg = f"Subject: {subject}\n\n{body}"

    with smtplib.SMTP("smtp.gmail.com", 587) as server:
        server.starttls()
        server.login(YOUR_EMAIL, YOUR_APP_PASSWORD)
        server.sendmail(YOUR_EMAIL, TO_EMAIL, msg)

    print("Email sent successfully!")

# --------- RUN THE TRACKER EVERY 6 HOURS ---------
while True:
    check_price()
    print("Waiting for 6 hours before next check...")
    time.sleep(6 * 60 * 60)  # 6 ghante = 6*60*60 seconds
