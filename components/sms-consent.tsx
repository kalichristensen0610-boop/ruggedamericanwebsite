import Link from 'next/link';

export function SmsConsent(){return <div className="rae-sms-consent" style={{background:'#fff',color:'#211f1b',padding:'16px',border:'1px solid #ded8d0',borderRadius:'8px',fontSize:'14px',lineHeight:1.6}}>
  <p style={{margin:'0 0 12px',fontWeight:700}}>Please select below to receive estimate updates</p>
  <p style={{margin:"0 0 12px"}}>You must be at least 18 years old to subscribe to texts. By checking the box, you confirm you are 18 or older.</p>
  <label style={{display:'flex',alignItems:'flex-start',gap:'10px',marginBottom:'14px',fontWeight:400,textTransform:'none',letterSpacing:'normal'}}><input type="checkbox" name="sms_transactional_consent" value="yes" style={{width:'18px',height:'18px',minHeight:0,flex:'0 0 18px',marginTop:'4px',accentColor:'#b83e12'}}/><span>I agree to receive automated informational text messages from Rugged American Exteriors at the phone number provided about my estimate request, appointment reminders, and project updates. Message frequency varies. Message and data rates may apply. Reply HELP for help or STOP to opt out.</span></label>
  <p style={{margin:'0 0 10px'}}>Consent is not a condition of purchase or submitting this form. Providing a phone number or selecting Text as a preferred contact method does not by itself grant SMS consent.</p>
  <p style={{margin:0}}><Link href="/privacy-policy" style={{color:'#9b350e',textDecoration:'underline'}}>Privacy Policy</Link> · <Link href="/terms-and-conditions" style={{color:'#9b350e',textDecoration:'underline'}}>Terms and Conditions</Link></p>
  <input type="hidden" name="sms_consent_version" value="2026-12-15"/>
</div>;}
