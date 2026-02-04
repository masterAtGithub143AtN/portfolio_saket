import React, { useRef, useState } from "react"
import emailjs from "@emailjs/browser"
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

const Contact = () => {
  const form = useRef()
  const [isSending, setIsSending] = useState(false)

  const sendEmail = (e) => {
    e.preventDefault()
    setIsSending(true)

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        toast.success("Message sent successfully 🚀", { theme: "dark" })
        form.current.reset()
        setIsSending(false)
      })
      .catch(() => {
        toast.error("Failed to send message ❌", { theme: "dark" })
        setIsSending(false)
      })
  }

  return (
    <section
      id="contact"
      className="relative py-28 px-[10vw] md:px-[6vw] lg:px-[20vw] flex justify-center"
    >
      <ToastContainer />

      <div className="w-full max-w-xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-500/20 blur-2xl" />

        <div className="relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-white">Let’s Connect</h2>
            <p className="text-gray-400 mt-3">
              Have an idea, opportunity, or just want to say hi?  
              Drop me a message 👇
            </p>
          </div>

          <form ref={form} onSubmit={sendEmail} className="space-y-6">
            {[
              { name: "user_name", type: "text", label: "Your Name" },
              { name: "user_email", type: "email", label: "Your Email" },
              { name: "subject", type: "text", label: "Subject" },
            ].map((field) => (
              <div key={field.name} className="relative">
                <input
                  type={field.type}
                  name={field.name}
                  required
                  placeholder=""
                  className="peer w-full bg-transparent border border-gray-600 rounded-lg px-4 pt-5 pb-2 text-white focus:outline-none focus:border-purple-500 transition"
                />
                <label
                  className="absolute left-4 top-4 text-gray-400 text-base transition-all
                  peer-focus:top-2 peer-focus:text-sm peer-focus:text-purple-400
                  peer-[&:not(:placeholder-shown)]:opacity-0"
                >
                  {field.label}
                </label>
              </div>
            ))}

            <div className="relative">
              <textarea
                name="message"
                rows="4"
                required
                placeholder=""
                className="peer w-full bg-transparent border border-gray-600 rounded-lg px-4 pt-5 pb-2 text-white focus:outline-none focus:border-purple-500 transition resize-none"
              />
              <label
                className="absolute left-4 top-4 text-gray-400 text-base transition-all
                peer-focus:top-2 peer-focus:text-sm peer-focus:text-purple-400
                peer-[&:not(:placeholder-shown)]:opacity-0"
              >
                Your Message
              </label>
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="relative w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold tracking-wide overflow-hidden group"
            >
              <span className="relative z-10">
                {isSending ? "Sending..." : "Send Message 🚀"}
              </span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
