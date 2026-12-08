import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Api from '../auth/Api';
import Loader from '../common/Loader';
import AllertMessage from '../common/AllertMessage';
import OtpInput from './OtpInput';

const VerifyResetOtp = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email || "";
    const [otpCode, setOtpCode] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        if(!email){
            navigate("/forgot-password");
        }
    },[email, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        await Api.post('/otp/verify-resetpass',{email, otpCode}).then(() => {
            setLoading(false);
            navigate('/reset-password',{state:{email}})
        }).catch((err) => {
            setLoading(false);
            console.log(err);
            setErrorMessage(err.response?.data || "Invalid Otp");
        })
    }

    const handleResend = async () => {
        setLoading(true);
        await Api.post("/auth/forgot-password",{email}).then(() => {
            setLoading(false);
            setSuccessMessage("Otp Sent Succesfully");
        }).catch((err) => {
            setLoading(false);
            setErrorMessage(err.response?.data || "Failed To Resend Otp")
        });    
    }

  return (
    <>
        <div className='form-page'>
        <div className="form-panel">
            
            <h3 className='text-center mb-4'>
                Verify Reset Otp
            </h3>

            <AllertMessage type='success' message={errorMessage}/>

            {
                errorMessage && (
                    <div className='alert alert-danger'>
                        {errorMessage}
                    </div>
                )
            }

            <form onSubmit={handleSubmit}>

                {loading && (<Loader/>)}

                <OtpInput value={otpCode} onChange={setOtpCode} />

                <div className="container d-flex justify-content-between ms my-3">
                    
                    <button type='submit' className='btn btn-outline-success btn-sm mt-3' disabled={otpCode.length !== 6 || loading}>
                        Verify Otp
                    </button>

                    <button type='button' className='btn btn-outline-warning btn-sm mt-3' onClick={handleResend}>
                        Resend Otp
                    </button>

                </div>
                

            </form>
        </div>
        </div>
    </>
  )
}

export default VerifyResetOtp