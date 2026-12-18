import base64
from datetime import datetime

import requests
from django.conf import settings


class MpesaError(Exception):
    """Raised when an M-Pesa API request fails."""


class MpesaService:

    @property
    def base_url(self):
        if settings.MPESA_ENVIRONMENT == "production":
            return "https://api.safaricom.co.ke"

        return "https://sandbox.safaricom.co.ke"

    def get_access_token(self):
        url = f"{self.base_url}/oauth/v1/generate?grant_type=client_credentials"

        try:
            response = requests.get(
                url,
                auth=(
                    settings.MPESA_CONSUMER_KEY,
                    settings.MPESA_CONSUMER_SECRET,
                ),
                timeout=30,
            )
        except requests.RequestException as exc:
            raise MpesaError(
                f"Unable to connect to M-Pesa: {exc}"
            ) from exc

        if response.status_code != 200:
            raise MpesaError(
                f"M-Pesa OAuth failed: "
                f"{response.status_code} - {response.text}"
            )

        data = response.json()
        access_token = data.get("access_token")

        if not access_token:
            raise MpesaError(
                "M-Pesa OAuth response did not contain an access token."
            )

        return access_token

    def generate_timestamp(self):
        return datetime.now().strftime("%Y%m%d%H%M%S")

    def generate_password(self, timestamp):
        raw_password = (
            f"{settings.MPESA_SHORTCODE}"
            f"{settings.MPESA_PASSKEY}"
            f"{timestamp}"
        )

        return base64.b64encode(
            raw_password.encode("utf-8")
        ).decode("utf-8")

    def stk_push(
        self,
        phone_number,
        amount,
        account_reference=None,
        transaction_description=None,
    ):
        access_token = self.get_access_token()

        timestamp = self.generate_timestamp()
        password = self.generate_password(timestamp)

        url = f"{self.base_url}/mpesa/stkpush/v1/processrequest"

        payload = {
            "BusinessShortCode": settings.MPESA_SHORTCODE,
            "Password": password,
            "Timestamp": timestamp,
            "TransactionType": settings.MPESA_TRANSACTION_TYPE,
            "Amount": int(amount),
            "PartyA": phone_number,
            "PartyB": settings.MPESA_SHORTCODE,
            "PhoneNumber": phone_number,
            "CallBackURL": settings.MPESA_CALLBACK_URL,
            "AccountReference": (
                account_reference
                or settings.MPESA_ACCOUNT_REFERENCE
            ),
            "TransactionDesc": (
                transaction_description
                or settings.MPESA_TRANSACTION_DESC
            ),
        }

        headers = {
            "Authorization": f"Bearer {access_token}",
            "Content-Type": "application/json",
        }

        try:
            response = requests.post(
                url,
                json=payload,
                headers=headers,
                timeout=30,
            )
        except requests.RequestException as exc:
            raise MpesaError(
                f"Unable to connect to M-Pesa STK Push: {exc}"
            ) from exc

        if response.status_code != 200:
            raise MpesaError(
                f"M-Pesa STK Push failed: "
                f"{response.status_code} - {response.text}"
            )

        data = response.json()

        if data.get("ResponseCode") != "0":
            raise MpesaError(
                data.get(
                    "ResponseDescription",
                    "M-Pesa STK Push request failed.",
                )
            )

        return data