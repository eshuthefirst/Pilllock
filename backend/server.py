from fastapi import FastAPI, APIRouter, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Dict
import uuid
from datetime import datetime, timezone
from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionResponse, CheckoutStatusResponse, CheckoutSessionRequest
import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Stripe configuration
STRIPE_API_KEY = os.environ.get('STRIPE_API_KEY')

# Resend configuration
RESEND_API_KEY = os.environ.get('RESEND_API_KEY')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
CONTACT_EMAIL = os.environ.get('CONTACT_EMAIL', 'eshwarsg2000@gmail.com')

# Initialize Resend
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

# Fixed product packages (security: never accept prices from frontend)
PRODUCTS = {
    "pilllock_device": {
        "name": "PillLock Smart Dispenser",
        "price": 79.99,
        "type": "one_time"
    },
    "premium_monthly": {
        "name": "PillLock Premium Subscription",
        "price": 4.99,
        "type": "subscription"
    }
}

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class PaymentRequest(BaseModel):
    product_id: str
    origin_url: str
    metadata: Optional[Dict[str, str]] = None

class PaymentTransaction(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    product_id: str
    product_name: str
    amount: float
    currency: str = "usd"
    payment_status: str = "pending"
    status: str = "initiated"
    metadata: Optional[Dict[str, str]] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactFormRequest(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    facility_type: Optional[str] = None
    num_devices: Optional[str] = None
    message: str

class ContactSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    company: Optional[str] = None
    phone: Optional[str] = None
    facility_type: Optional[str] = None
    num_devices: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Basic routes
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks

# Contact form route
@api_router.post("/contact")
async def submit_contact_form(request: ContactFormRequest):
    """Submit a contact form and send email notification"""
    
    # Save to database
    submission = ContactSubmission(
        name=request.name,
        email=request.email,
        company=request.company,
        phone=request.phone,
        facility_type=request.facility_type,
        num_devices=request.num_devices,
        message=request.message
    )
    
    submission_doc = submission.model_dump()
    submission_doc['created_at'] = submission_doc['created_at'].isoformat()
    await db.contact_submissions.insert_one(submission_doc)
    
    # Build email HTML
    html_content = f"""
    <html>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #0D9488; border-bottom: 2px solid #0D9488; padding-bottom: 10px;">
                New Enterprise Inquiry from PillLock Website
            </h2>
            
            <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                <tr>
                    <td style="padding: 10px; background-color: #f1f5f9; font-weight: bold; width: 150px;">Name:</td>
                    <td style="padding: 10px; background-color: #f8fafc;">{request.name}</td>
                </tr>
                <tr>
                    <td style="padding: 10px; background-color: #f1f5f9; font-weight: bold;">Email:</td>
                    <td style="padding: 10px; background-color: #f8fafc;">{request.email}</td>
                </tr>
                <tr>
                    <td style="padding: 10px; background-color: #f1f5f9; font-weight: bold;">Company:</td>
                    <td style="padding: 10px; background-color: #f8fafc;">{request.company or 'Not provided'}</td>
                </tr>
                <tr>
                    <td style="padding: 10px; background-color: #f1f5f9; font-weight: bold;">Phone:</td>
                    <td style="padding: 10px; background-color: #f8fafc;">{request.phone or 'Not provided'}</td>
                </tr>
                <tr>
                    <td style="padding: 10px; background-color: #f1f5f9; font-weight: bold;">Facility Type:</td>
                    <td style="padding: 10px; background-color: #f8fafc;">{request.facility_type or 'Not provided'}</td>
                </tr>
                <tr>
                    <td style="padding: 10px; background-color: #f1f5f9; font-weight: bold;">Estimated Devices:</td>
                    <td style="padding: 10px; background-color: #f8fafc;">{request.num_devices or 'Not provided'}</td>
                </tr>
            </table>
            
            <div style="margin-top: 20px; padding: 15px; background-color: #f8fafc; border-left: 4px solid #0D9488;">
                <h3 style="margin-top: 0; color: #0D9488;">Message:</h3>
                <p style="white-space: pre-wrap;">{request.message}</p>
            </div>
            
            <p style="margin-top: 30px; font-size: 12px; color: #64748b;">
                This inquiry was submitted via the PillLock website contact form.<br>
                Submitted at: {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S UTC')}
            </p>
        </div>
    </body>
    </html>
    """
    
    # Send email via Resend
    try:
        if RESEND_API_KEY and RESEND_API_KEY != 're_your_api_key_here':
            params = {
                "from": SENDER_EMAIL,
                "to": [CONTACT_EMAIL],
                "subject": f"PillLock Enterprise Inquiry from {request.name}",
                "html": html_content,
                "reply_to": request.email
            }
            
            email_result = await asyncio.to_thread(resend.Emails.send, params)
            logger.info(f"Email sent successfully: {email_result}")
            
            return {
                "status": "success",
                "message": "Thank you for your inquiry! We'll get back to you within 24-48 hours.",
                "email_sent": True
            }
        else:
            logger.warning("Resend API key not configured, email not sent")
            return {
                "status": "success",
                "message": "Thank you for your inquiry! We've received your message and will get back to you soon.",
                "email_sent": False,
                "note": "Email notification pending configuration"
            }
            
    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")
        # Still return success since we saved to database
        return {
            "status": "success",
            "message": "Thank you for your inquiry! We've received your message and will get back to you soon.",
            "email_sent": False
        }

# Payment routes
@api_router.post("/payments/checkout")
async def create_checkout_session(request: Request, payment_request: PaymentRequest):
    """Create a Stripe checkout session for a product"""
    
    # Validate product exists
    if payment_request.product_id not in PRODUCTS:
        raise HTTPException(status_code=400, detail="Invalid product ID")
    
    product = PRODUCTS[payment_request.product_id]
    amount = product["price"]
    
    # Build URLs from provided origin
    success_url = f"{payment_request.origin_url}/payment-success?session_id={{CHECKOUT_SESSION_ID}}"
    cancel_url = f"{payment_request.origin_url}/payment-cancelled"
    
    # Initialize Stripe checkout
    host_url = str(request.base_url).rstrip('/')
    webhook_url = f"{host_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
    
    # Prepare metadata
    metadata = payment_request.metadata or {}
    metadata["product_id"] = payment_request.product_id
    metadata["product_name"] = product["name"]
    metadata["product_type"] = product["type"]
    
    # Create checkout session
    checkout_request = CheckoutSessionRequest(
        amount=float(amount),
        currency="usd",
        success_url=success_url,
        cancel_url=cancel_url,
        metadata=metadata
    )
    
    try:
        session: CheckoutSessionResponse = await stripe_checkout.create_checkout_session(checkout_request)
        
        # Create payment transaction record
        transaction = PaymentTransaction(
            session_id=session.session_id,
            product_id=payment_request.product_id,
            product_name=product["name"],
            amount=amount,
            currency="usd",
            payment_status="pending",
            status="initiated",
            metadata=metadata
        )
        
        # Save to database
        transaction_doc = transaction.model_dump()
        transaction_doc['created_at'] = transaction_doc['created_at'].isoformat()
        transaction_doc['updated_at'] = transaction_doc['updated_at'].isoformat()
        await db.payment_transactions.insert_one(transaction_doc)
        
        return {
            "url": session.url,
            "session_id": session.session_id
        }
        
    except Exception as e:
        logger.error(f"Error creating checkout session: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to create checkout session: {str(e)}")

@api_router.get("/payments/status/{session_id}")
async def get_payment_status(request: Request, session_id: str):
    """Get the status of a payment session"""
    
    # Check if already processed
    existing = await db.payment_transactions.find_one(
        {"session_id": session_id},
        {"_id": 0}
    )
    
    if existing and existing.get("payment_status") == "paid":
        return {
            "status": existing.get("status", "complete"),
            "payment_status": "paid",
            "amount": existing.get("amount"),
            "currency": existing.get("currency"),
            "product_name": existing.get("product_name")
        }
    
    # Initialize Stripe checkout
    host_url = str(request.base_url).rstrip('/')
    webhook_url = f"{host_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
    
    try:
        checkout_status: CheckoutStatusResponse = await stripe_checkout.get_checkout_status(session_id)
        
        # Update database
        update_data = {
            "status": checkout_status.status,
            "payment_status": checkout_status.payment_status,
            "updated_at": datetime.now(timezone.utc).isoformat()
        }
        
        await db.payment_transactions.update_one(
            {"session_id": session_id},
            {"$set": update_data}
        )
        
        return {
            "status": checkout_status.status,
            "payment_status": checkout_status.payment_status,
            "amount": checkout_status.amount_total / 100,  # Convert from cents
            "currency": checkout_status.currency,
            "product_name": existing.get("product_name") if existing else None
        }
        
    except Exception as e:
        logger.error(f"Error getting payment status: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to get payment status: {str(e)}")

@api_router.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    """Handle Stripe webhook events"""
    
    host_url = str(request.base_url).rstrip('/')
    webhook_url = f"{host_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
    
    try:
        body = await request.body()
        signature = request.headers.get("Stripe-Signature")
        
        webhook_response = await stripe_checkout.handle_webhook(body, signature)
        
        # Update payment transaction
        if webhook_response.session_id:
            update_data = {
                "status": webhook_response.event_type,
                "payment_status": webhook_response.payment_status,
                "updated_at": datetime.now(timezone.utc).isoformat()
            }
            
            await db.payment_transactions.update_one(
                {"session_id": webhook_response.session_id},
                {"$set": update_data}
            )
        
        return {"status": "success"}
        
    except Exception as e:
        logger.error(f"Webhook error: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))

@api_router.get("/products")
async def get_products():
    """Get available products"""
    return PRODUCTS

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
