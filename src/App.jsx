import React, { useState } from 'react'

export default function App() {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitHendler = (e) => {
    e.preventDefault()
    const copyTask = [...task]
    copyTask.push({ title, details })
    setTask(copyTask)
    setTitle('')
    setDetails('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 flex flex-col items-center py-10 px-4">

      <form 
        onSubmit={submitHendler}
        className="backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-8 w-full max-w-md text-white"
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          ✨ Notes App
        </h2>

        <input
          type="text"
          placeholder="Enter Heading..."
          className="w-full mb-4 px-4 py-3 rounded-xl bg-white/30 placeholder-white text-black outline-none focus:ring-2 focus:ring-white"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Enter Details..."
          className="w-full mb-5 px-4 py-3 rounded-xl bg-white/30 placeholder-white text-black outline-none focus:ring-2 focus:ring-white"
          rows="3"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />

        <button className="w-full bg-white text-purple-600 font-semibold py-3 rounded-xl hover:scale-105 transition duration-300">
          Add Note 🚀
        </button>
      </form>

      <div className="mt-12 w-full max-w-5xl">
        <h1 className="text-3xl font-bold text-white mb-8 text-center">
          Your Notes
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {task.map((elem, idx) => (
            <div 
              key={idx}
              className="bg-white/20 backdrop-blur-lg border border-white/30 text-black p-5 rounded-2xl shadow-xl hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-bold mb-2">
                {elem.title}
              </h3>
              <p className="text-sm opacity-90">
                {elem.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}