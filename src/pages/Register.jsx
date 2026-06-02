import { useState } from "react"
import { useNavigate } from "react-router-dom"
function Register() {
    const navigate = useNavigate()
    const [formData,setFormData]=useState({
        fullName:"",
        email:"",
        studentId:"",
        password:"",
        confirmPassword:"",
    })
    const [error,setError]=useState("")
    const [success,setSuccess]=useState(false)
    const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
    
    if(formData.password!==formData.confirmPassword){
        setError("Passwords do not match!")
        return
    }
    if(formData.password.length<6){
        setError("Passwords must be atleast 6 characters.")
        return
    }
    setError("")
    setSuccess(true)
}
return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
            {/* Header*/}
            <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-indigo-700">Student Portal</h1>
                <p className="text-gray-500 mt-1">Create your account</p>
            </div>
            {success &&(
                <div className="bg-green-100 text-green-700 px-4 py-3 rounded-lg mb-4 text-sm">Registration Successful!</div>
            )}
                {error &&(
                    <div className="bg-red-100 text-red-600 px-4 py-3 rounded-lg mb-4 text-sm">{error}</div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name
                        </label>
                    
                    <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Tejaswini B"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                    </div>
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address</label>
        <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="tejaswiniib2006@gmail.com"
        required
        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-indigo-400"
        />
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                Student ID </label>
                <input
                type="text"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                placeholder="MDL24CS197"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                Password</label>
                <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Min 6 characters"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Confirm Password</label>
                        <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Repeat your password"
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        />
                        </div>
                        
                        <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        >
                        Create Account
                        </button>
                        </form>

                        <p className="text-center text-sm text-gray-500 mt-4">
                            Already have an account? {" "}
                            <span onClick={() => navigate("/login")} className="text-indigo-600 font-medium cursor-pointer hover:underline">
  Log in
</span>
                        </p>    
</div>

    </div>
)
}
                export default Register