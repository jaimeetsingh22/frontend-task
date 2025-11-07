import React, { useRef, useEffect } from 'react'
import { NavLink } from 'react-router-dom'

const items = [
    { label: 'Recent Trend', to: '/dashboard/recent', icon: '📈', working: true },
    { label: 'Creators', to: '#', icon: '👥' },
    { label: 'Application', to: '#', icon: '📁' },
    { label: 'KYC Reviews', to: '#', icon: '🧾' },
    { label: 'User Analytics', to: '#', icon: '📊' },
    { label: 'Payouts', to: '#', icon: '💵' },
    { label: 'Payout Request', to: '#', icon: '💳' },
    { label: 'Settings', to: '#', icon: '⚙️' },
]

export default function Sidebar({ open, setOpen }) {
    // close when clicking outside (works by Dashboard backdrop too)
    const panelRef = useRef(null)

    useEffect(() => {
        function onKey(e) {
            if (e.key === 'Escape' && open) setOpen(false)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open, setOpen])

    return (
        <>
            {/* Backdrop only when expanded */}
            <div
                className={`fixed inset-0 z-30 transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setOpen(false)}
                aria-hidden="true"
            >
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
            </div>

            <aside
                className={`fixed left-0 top-0 bottom-0 z-40 transform transition-all duration-300 ${open ? 'w-72' : 'w-16'}`}
                aria-hidden="false"
            >
                <div
                    ref={panelRef}
                    className={`h-full flex flex-col justify-between ${open ? 'card rounded-r-2xl border-r border-white/6 p-4 backdrop-blur-xxl' : ''}`}
                    style={{ minWidth: open ? 288 : 64 }}
                >
                    <div>
                        <div className={`flex items-center gap-3 mb-6 ${open ? '' : 'flex-col pt-4'}`}>
                            {!open ? (
                                <div className="flex justify-center pb-4">
                                    <button
                                        onClick={() => setOpen(true)}
                                        className="p-2 rounded-md bg-white/5 hover:bg-white/7 transition"
                                        aria-label="Open menu"
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M3 12h18M3 6h18M3 18h18" />
                                        </svg>
                                    </button>
                                </div>
                            ) : (
                                <div onClick={() => setOpen(false)} className="px-4 pb-4 cursor-pointer">
                                    X
                                </div>
                            )}
                            <div className={`w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold ${open ? '' : 'mx-auto'}`}>
                                C
                            </div>
                            {open && (
                                <div>
                                    <div className="text-lg font-semibold">Nothing</div>
                                    <div className="text-xs text-white/60">Admin</div>
                                </div>
                            )}
                        </div>

                        <nav className="flex flex-col gap-2">
                            {items.map((it) =>
                                it.working ? (
                                    <NavLink
                                        key={it.label}
                                        to={it.to}
                                        onClick={() => setOpen(false)}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors ${isActive ? 'bg-yellow-500/10' : ''} ${open ? '' : 'justify-center'}`
                                        }
                                        title={!open ? it.label : undefined}
                                    >
                                        <span className="text-xl">{it.icon}</span>
                                        {open && <span className="font-medium">{it.label}</span>}
                                    </NavLink>
                                ) : (
                                    <div
                                        key={it.label}
                                        className={`flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors ${open ? '' : 'justify-center'} cursor-default`}
                                        title={!open ? it.label : undefined}
                                        onClick={() => setOpen(false)}
                                    >
                                        <span className="text-xl">{it.icon}</span>
                                        {open && <span className="font-medium">{it.label}</span>}
                                    </div>
                                )
                            )}
                        </nav>
                    </div>

                    {/* bottom compact open button shown when collapsed */}

                </div>
            </aside>
        </>
    )
}
