import { useEffect } from "react"
import { useParams } from "react-router-dom"

const EmailVerify = () => {
    const {token} = useParams()

    

    useEffect(()=> {
        fetch(`http://localhost:8000/verifyEmail/${token}`)
        .then((res)=> res.json())
        .then((data)=> console.log(data))
    }, [])

    
  return (
    <div>
      Email Verify page {token}
    </div>
  )
}

export default EmailVerify
