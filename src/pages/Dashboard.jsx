import {useState } from "react"
    const studentData={
        name :"Tejaswini B",
        studentId : "MDL24CS197",
        course : "Computer Science and Engineering",
        semester : "4th",
    }
    const stats=[
        {label : "Courses",value :6},
        {label: "Attendance", value: "87%" },
  { label: "Assignments Due", value: "3" },
  { label: "CGPA", value: "9.71" },
    ]

    const courses=[
{ name: "Data Structures", grade: "A", progress: 75 },
  { name: "Operating Systems", grade: "B+", progress: 60 },
  { name: "Web Development", grade: "A+", progress: 90 },
]

function Dashboard() {
    const[active,setActive]=useState("dashboard")
    return (
        <div className ="h-screen flex overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100">
            <aside className ="w-56 bg-indigo-700 text-white flex flex-col h-full">
            <div className ="p-5 border-b border-indigo-600">
                <h1 className="text-lg font-bold">Student Portal</h1>
        </div>
        <nav className ="flex-1 p-4 space-y-1">
        {["Dashboard","Courses","Grades","Settings"].map((item)=>(
            <button key={item}
            onClick={()=>setActive(item.toLowerCase())}
            className={`w-full text-left px-4 py-2 rounded-lg text-sm transition
                ${active === item.toLowerCase()
                  ? "bg-white text-indigo-700 font-semibold"
                  : "text-indigo-200 hover:bg-indigo-600"}`}
            >
            {item}
            </button>
        ))}
        </nav>
        <div className="p-4 border-t border-indigo-600">
          <button className="text-sm text-indigo-200 hover:text-white">Logout</button>
        </div>
      </aside>
      <main className="flex-1 p-6 overflow-y-auto">
        <h2 className ="text-2xl font-bold text-gray-800 mb-4">Welcome, {studentData.name}!</h2>
        <p className ="text-gray-500 text-sm mb-6">
            {studentData.course} . {studentData.semester}
            </p>
            <div className="grid grid-cols-4 gap-4 mb-6">
                {stats.map((s)=>(<div key={s.label}className="bg-white rounded-xl p-4 shadow-sm text-center">
              <div className="text-2xl font-bold text-indigo-700">{s.value}</div>
              <div className="text-xs text-gray-500 mt-1">{s.label}</div>
            </div>

                ))}
            </div>
            <div className="bg-white rounded-xl shadow-sm p-5">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Current Courses</h3>
                <div className="space-y-4">
                    {courses.map((c)=>(
                        <div key={c.name} className = "space-y-2">
                            <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-800">{c.name}</p>
                  <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">
                    {c.grade}
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-indigo-500 h-2 rounded-full"
                    style={{ width: `${c.progress}%` }}
                  />
                  </div>
                </div>
            
                    ))}


                        </div></div>
                
      </main>
            </div>
        
    )
}
export default Dashboard

        