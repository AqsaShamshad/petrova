'use client'
import { useRouter } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'
// import { FaArrowLeft, FaPaperPlane, FaPaw, FaRegLightbulb } from 'react-icons/fa'
// import { IoMdClose } from 'react-icons/io'

export default function ChatLayout() {
    const router = useRouter()
    const [messages, setMessages] = useState<{ user: string; bot: string }[]>([])
    const [input, setInput] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const [quickTipsVisible, setQuickTipsVisible] = useState(true)
    const [error, setError] = useState<string | null>(null);

    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    useEffect(() => {
        inputRef.current?.focus()
    }, [])


    const sendMessage = async () => {
        if (!input.trim()) return
        setError(null);
    
        const userMessage = input
        setMessages([...messages, { user: userMessage, bot: '' }])
        setInput('')
        setIsTyping(true)
        setQuickTipsVisible(false)
    
        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMessage }),
            })
    
            if (!res.ok) throw new Error('Network response was not ok')
    
            const data = await res.json()
            if (!data.success) throw new Error(data.message || 'Failed to get response')
    
            setMessages(prev => [...prev, {
                user: '',
                bot: data.reply || "I couldn't process that request. Please try again."
            }])
        } catch (error) {
            console.error('Error:', error)
            setError(error instanceof Error ? error.message : 'An unknown error occurred')
            setMessages(prev => [...prev, {
                user: '',
                bot: "Sorry, I'm having trouble connecting. Please try again later."
            }])
        } finally {
            setIsTyping(false)
        }
    }


    const quickTips = [
        "My dog is vomiting yellow foam",
        "Cat not eating for 2 days",
        "Safe pain relief for rabbits",
        "Bird feather plucking causes"
    ]

    return (
        <div className="min-h-screen flex flex-col bg-lightWhite text-gray-800">
            {/* <header className="p-4 border-b border-gray-200 flex items-center justify-between bg-white shadow-sm">
                <button 
                    onClick={() => push('/')} 
                    className="text-gray-600 transition-colors hover:text-primary"
                    aria-label="Go back to home"
                >
                    <FaArrowLeft className="md:text-[20px] text-[16px]" />
                </button>
                <h1 className="md:text-[20px] text-[16px] font-semibold text-primary flex items-center">
                    <FaPaw className="mr-2" /> Pet Health Assistant
                </h1>
                <div className="w-6"></div> 
            </header> */}

            {/* <main className="flex-1 p-4 max-w-4xl w-full mx-auto overflow-hidden flex flex-col">
                <div className="flex-1 overflow-auto space-y-4 md:space-y-6 py-2 md:py-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                    {messages.length === 0 ? (
                        <div className="text-center py-8 md:py-12">
                            <FaPaw className="mx-auto text-primary text-4xl mb-4 animate-bounce" />
                            <h2 className="md:text-[20px] text-[16px] font-semibold text-gray-700">Pet Health Assistant</h2>
                            <p className="text-gray-500 mt-2 md:text-[18px] text-[14px] max-w-md mx-auto">
                                Describe your pet's symptoms and get expert advice from our AI veterinarian.
                            </p>

                            {quickTipsVisible && (
                                <div className="mt-6 md:mt-8 bg-lightGreen/20 border border-lightGreen rounded-lg p-3 md:p-4 max-w-md mx-auto">
                                    <div className="flex justify-between items-center mb-2 md:mb-3">
                                        <h3 className="text-sm font-medium text-primary flex items-center">
                                            <FaRegLightbulb className="mr-2" /> Quick Start Tips
                                        </h3>
                                        <button
                                            onClick={() => setQuickTipsVisible(false)}
                                            className="text-gray-500 hover:text-gray-700"
                                            aria-label="Close quick tips"
                                        >
                                            <IoMdClose />
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        {quickTips.map((tip, i) => (
                                            <button
                                                key={i}
                                                onClick={() => {
                                                    setInput(tip)
                                                    inputRef.current?.focus()
                                                }}
                                                className="text-xs bg-lightGreen/30 hover:bg-lightGreen/40 p-2 rounded text-left transition-colors text-gray-700"
                                            >
                                                {tip}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                    messages.filter(msg => msg.user || msg.bot).map((msg, i) => (
                            <div key={i} className="space-y-3">
                                {msg.user && (
                                    <div className="flex justify-end">
                                        <div className="bg-primary text-white p-3 md:p-4 rounded-lg max-w-[80%] md:max-w-md lg:max-w-lg border border-lightGreen shadow-lg">
                                            <p>{msg.user}</p>
                                        </div>
                                    </div>
                                )}
                                {msg.bot && (
                                    <div className="flex">
                                        <div className="bg-white p-3 md:p-4 rounded-lg max-w-[80%] md:max-w-md lg:max-w-lg border border-primary shadow-lg">
                                            <div className="flex items-center mb-1">
                                                <FaPaw className="text-primary mr-2" />
                                                <span className="font-bold text-primary">Pet Doctor:</span>
                                            </div>
                                            <p className="text-gray-700 whitespace-pre-wrap">{msg.bot}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                    {isTyping && (
                        <div className="flex">
                            <div className="bg-white p-3 md:p-4 rounded-lg max-w-[80%] md:max-w-md lg:max-w-lg border border-primary shadow-lg">
                                <div className="flex items-center mb-1">
                                    <FaPaw className="text-primary mr-2" />
                                    <span className="font-bold text-primary">Pet Doctor:</span>
                                </div>
                                <div className="flex space-x-2 pt-1">
                                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="relative flex">
                        <input
                            ref={inputRef}
                            className="flex-1 p-3 md:p-4 pr-12 rounded-lg bg-white border border-gray-300 focus:border-primary focus:outline-none text-gray-800 placeholder-gray-400 shadow-sm"
                            type="text"
                            placeholder="Describe your pet's symptoms..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                            aria-label="Type your message"
                        />
                        <button
                            className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-2 rounded-full transition-all ${input.trim() ? 'bg-primary text-white hover:bg-lightGreen' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                            onClick={sendMessage}
                            disabled={!input.trim()}
                            aria-label="Send message"
                        >
                            <FaPaperPlane />
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2 text-center">
                        Note: AI-generated advice. For emergencies, contact a veterinarian immediately.
                    </p>
                </div>
            </main> */}
        </div>
    )
}