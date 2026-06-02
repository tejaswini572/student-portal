import {useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {
    const navigate = useNavigate()
    const [formData,setFormData]=useState({
        email:"",
        password:"",
        rememberMe: false,
    })
    
    const [error,setError]=useState("")
    const [success,setSuccess]=useState(false)
    const handleChange=(e)=>{
        const value=e.target.type==="checkbox"? e.target.checked : e.target.value
setFormData({...formData,[e.target.name]: value})
    }

    const handleSubmit=(e)=>{
        e.preventDefault()
        if(formData.email==="tejaswiniib2006@gmail.com" && formData.password==="tejuteju12345")

        {
            setError("")
        setSuccess(true)
setTimeout(() => navigate("/dashboard"), 1000)
        }
        else{
            setError("Invalid email or password!")
            setSuccess(false)
        }
    }


return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
            {/* Header*/}
            <div className="text-center mb-6">
               <h1 className="text-3xl font-bold text-indigo-700">Welcome Back</h1>
                <p className="text-gray-500 mt-1">Sign in to your student account</p>
                </div>
                {success && (
                    <div className="  bg-green-100 text-green-700 px-4 py-3 rounded-lg mb-4 text-sm">Login Successful!</div>
                )}
                {error &&(
                    <div className="bg-red-100 text-red-600 px-4 py-3 rounded-lg mb-4 text-sm">{error}</div>

                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                </label>
                <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tejaswiniib2006@gmail.com"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Password
                    </label>
                    <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />  
                </div>
                <div className="flex items-center">
                    <input
                    type="checkbox"
                    name="rememberMe"
                    id="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-400 border-gray-300 rounded"
                    />
                    <label htmlFor="rememberMe" className="text-sm text-gray-600">
                        Remember me
                    </label>
                    </div>
<button 
type="submit"
className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition duration-200">
Sign In
</button>
</form>

 <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-gray-200"></div>
          <span className="text-xs text-gray-400">or</span>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        <p className="text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <span onClick={() => navigate("/register")} className="text-indigo-600 font-medium cursor-pointer hover:underline">
  Register here
</span>
        </p>
        </div>
        </div>
)
}
export default Login