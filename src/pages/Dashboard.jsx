import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import RecentTrend, { EmbeddedChart } from './RecentTrend' // <-- import EmbeddedChart here
import { dummyStats } from '../data'
import logo from '../logo.png' // ensure logo exists at src/logo.png

export default function Dashboard() {
    const [open, setOpen] = useState(false);
    // use data for showing actual dashboard data from api
    const [data, setData] = useState();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // since api is not provided, using dummy data for stats
    // i will leave space for api callings if needed in future

    useEffect(() => {
        // set loading false after 1 second for demo purpose
       const clear = setTimeout(() => {
            setLoading(false);
        }, 1000);
        const fetchData = async () => {
            // API call area
            try {
                const res = await fetch('API_ENDPOINT_FOR_DASHBOARD_DATA');
                const jsonData = await res.json();
                setData(jsonData); // set the fetched data
                if (jsonData.ok) {
                    setLoading(false);
                    setError(null);
                } else {
                    console.error('Failed to fetch dashboard data');
                    setError('Failed to fetch dashboard data.', jsonData.error); // if contains error info on the json data response
                    setLoading(false);
                }
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
                setLoading(false);
                setError('An error occurred while fetching data.', error.message);
            } finally {
                setLoading(false);
            }
        }
        // fetchData();
        return () => {
            // cleanup if needed
            clearTimeout(clear);
        }
    }, [
        // add dependencies if needed
    ])

    // error component
    // if (error) {
    //     return (
    //         <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
    //             <div className="text-center">
    //                 <h1 className="text-3xl font-bold mb-4">Error Loading Dashboard</h1>
    //                 <p className="text-red-500">{error}</p>
    //             </div>
    //         </div>
    //     )
    // }

    return loading ? <>
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">

        <div class="animate-spin inline-block size-6 border-3 border-current border-t-transparent text-blue-100 rounded-full dark:text-blue-100 w-20 h-20" role="status" aria-label="loading">
            <span class="sr-only">Loading...</span>
        </div>
    </div>
    </> : (
        <div className="min-h-screen flex bg-transparent text-white">
            <Sidebar open={open} setOpen={setOpen} />

            <div className={`flex-1 transition-all ml-16 duration-300 ${open ? 'dimmed' : 'undimmed'}`}>
                {/* Header box */}
                <div className="mx-6 mt-6 card p-6 rounded-2xl">
                    <div className="flex items-center justify-between">
                        {/* left: logo + name */}
                        <div className="flex items-center gap-3">
                            <img src={logo} alt="logo" className="w-12 h-12 rounded-full logo-shadow" />
                            <div>
                                <div className="text-sm text-white/80">Nothing</div>
                            </div>
                        </div>

                        {/* center: welcome */}
                        <div className="text-center">
                            <h2 className="text-3xl font-extrabold">Welcome Back <span className="text-yellow-400">User</span></h2>
                        </div>

                        {/* right: mini logo */}
                        <div className="w-12 h-12">
                            <img src={logo} alt="brand" className="w-12 h-12 object-cover rounded-full shadow-md" />
                        </div>
                    </div>

                    {/* four small stat cards inside header */}
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white/5 card p-4 rounded-xl">
                            <div className="text-sm text-white/70">Total Creators</div>
                            <div className="text-2xl font-bold mt-2">{dummyStats.totalCreators.toLocaleString()}</div>
                            <div className="text-xs text-green-400 mt-1">+12 from last month</div>
                        </div>
                        <div className="bg-white/5 card p-4 rounded-xl">
                            <div className="text-sm text-white/70">Active Creator</div>
                            <div className="text-2xl font-bold mt-2">{dummyStats.activeCreator.toLocaleString()}</div>
                            <div className="text-xs text-green-400 mt-1">71% of total creators</div>
                        </div>
                        <div className="bg-white/5 card p-4 rounded-xl">
                            <div className="text-sm text-white/70">Total Calls Today</div>
                            <div className="text-2xl font-bold mt-2">{dummyStats.totalCallsToday.toLocaleString()}</div>
                            <div className="text-xs text-green-400 mt-1">+18 from yesterday</div>
                        </div>
                        <div className="bg-white/5 card p-4 rounded-xl">
                            <div className="text-sm text-white/70">Mood Matches</div>
                            <div className="text-2xl font-bold mt-2">{dummyStats.moodMatches.toLocaleString()}</div>
                            <div className="text-xs text-green-400 mt-1">87% success rate</div>
                        </div>
                    </div>
                </div>

                {/* small buttons right side (Advance Analytics / Today) */}
                <div className="flex justify-end items-center gap-3 px-8 mt-4">
                    <button className="bg-white/5 px-4 py-2 rounded-full text-sm hover:bg-white/7">Advance Analytics</button>
                    <div className="bg-white/5 px-4 py-2 rounded-full text-sm hover:bg-white/7">Today ▿</div>
                </div>

                {/* main body content */}
                <div className="px-6 py-6 space-y-6">
                    {/* three wide cards row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Card 1 */}
                        <div className="card text-center p-6">
                            <h3 className="text-lg font-semibold">Expert <span className="text-yellow-400">Consultations</span></h3>
                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <div className="text-sm text-white/70">Sessions Today</div>
                                    <div className="text-2xl font-bold">247</div>
                                    <div className="text-xs text-green-400 mt-1">∿ +12 vs yesterday</div>
                                </div>
                                <div>
                                    <div className="text-sm text-white/70">Avg. Duration</div>
                                    <div className="text-2xl font-bold">18.5m</div>
                                    <div className="text-xs text-white/70 mt-1">Minutes per session</div>
                                </div>

                                <div>
                                    <div className="text-sm text-white/70">Revenue Today</div>
                                    <div className="text-xl font-bold">$4,940</div>
                                </div>
                                <div>
                                    <div className="text-sm text-white/70">Satisfaction Rate</div>
                                    <div className="text-xl font-bold">⭐ 4.8</div>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="card text-center p-6">
                            <h3 className="text-lg font-semibold">Gaming & <span className="text-yellow-400">Challenges</span></h3>
                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <div className="text-sm text-white/70">Games Played</div>
                                    <div className="text-2xl font-bold">1,847</div>
                                    <div className="text-xs text-green-400 mt-1">∿ +25 vs yesterday</div>
                                </div>
                                <div>
                                    <div className="text-sm text-white/70">Avg. Duration</div>
                                    <div className="text-2xl font-bold">634</div>
                                    <div className="text-xs text-white/70 mt-1">Currently playing</div>
                                </div>

                                <div>
                                    <div className="text-sm text-white/70">Challenges Won</div>
                                    <div className="text-xl font-bold">892</div>
                                </div>
                                <div>
                                    <div className="text-sm text-white/70">Avg. Game Time</div>
                                    <div className="text-xl font-bold">12.3m</div>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="card text-center p-6">
                            <h3 className="text-lg font-semibold">Call Connection <span className="text-yellow-400">Analytics</span></h3>
                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <div className="text-sm text-white/70">Connection Success Rate</div>
                                    <div className="text-2xl font-bold">94.2%</div>
                                    <div className="text-xs text-green-400 mt-1">∿ +2.1 vs last week</div>
                                </div>
                                <div>
                                    <div className="text-sm text-white/70">Avg. Wait Time</div>
                                    <div className="text-2xl font-bold">1.8m</div>
                                    <div className="text-xs text-white/70 mt-1">Before connection</div>
                                </div>

                                <div>
                                    <div className="text-sm text-white/70">Peak Hours</div>
                                    <div className="text-xl font-bold">8-11 PM</div>
                                </div>
                                <div>
                                    <div className="text-sm text-white/70">Repeat Calls</div>
                                    <div className="text-xl font-bold">67%</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* trending + chart */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="card p-6">
                            <h3 className="text-lg text-center font-semibold">Trending Vibes <span className='text-yellow-500'>Analytics</span></h3>
                            <div className="mt-6 space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3"> <span>💗</span>Romantic</div>
                                    <div className="w-1/2 bg-white/10 rounded-full h-3"><div className="bg-yellow-400 h-3 rounded-full" style={{ width: '80%' }}>
                                    </div>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3"><span>🤝</span> Friendship</div>
                                    <div className="w-1/2 bg-white/10 rounded-full h-3"><div className="bg-yellow-400 h-3 rounded-full" style={{ width: '60%' }}></div></div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3"><span>😜</span>Chill</div>
                                    <div className="w-1/2 bg-white/10 rounded-full h-3"><div className="bg-yellow-400 h-3 rounded-full" style={{ width: '45%' }}></div></div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3"><span>😥</span>Feeling Lonely</div>
                                    <div className="w-1/2 bg-white/10 rounded-full h-3"><div className="bg-yellow-400 h-3 rounded-full" style={{ width: '30%' }}></div></div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span>☹️</span> sad</div>
                                    <div className="w-1/2 bg-white/10 rounded-full h-3"><div className="bg-yellow-400 h-3 rounded-full" style={{ width: '90%' }}></div></div>
                                </div>
                            </div>
                        </div>

                        <div className="card p-6">
                            <h3 className="text-lg text-center font-semibold">Hourly Demand & <span className='text-yellow-500'>Supply Trend</span></h3>
                            <div className="mt-6">
                                {/* Use the named EmbeddedChart component */}
                                <EmbeddedChart chartData={data} />
                            </div>
                        </div>
                    </div>

                    {/* pending / creators */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="card p-6 text-center">
                            <div className="text-sm text-white/70">Pending Applications</div>
                            <div className="text-4xl font-bold mt-4">45</div>
                            <div className="text-xs text-green-400 mt-1">+8 vs yesterday</div>
                        </div>
                        <div className="card p-6 text-center">
                            <div className="text-sm text-white/70">Creators Under Review</div>
                            <div className="text-4xl font-bold mt-4">12</div>
                            <div className="text-xs text-white/60 mt-1">Avg. review time 2.3 days</div>
                        </div>
                    </div>

                    {/* engagement / mood */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="card text-center p-6">
                            <h4 className="font-semibold">Platform <span className='text-yellow-500' >Engagement</span></h4>
                            <div className="mt-4 grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-sm text-white/70">Total Sessions Today</div>
                                    <div className="text-xl font-bold">2,847</div>
                                    <div className="text-xs text-green-400 mt-1">∿ +8.2 from last month</div>
                                </div>
                                <div>
                                    <div className="text-sm text-white/70">Avg. Session Duration</div>
                                    <div className="text-xl font-bold">12.4m</div>
                                    <div className="text-xs text-white/70 mt-1">Minutes per session</div>
                                </div>
                                <div>
                                    <div className="text-sm text-white/70">User Retention Rate</div>
                                    <div className="text-xl font-bold">78.5%</div>
                                </div>
                                <div>
                                    <div className="text-sm text-white/70">Avg. Rating</div>
                                    <div className="text-xl font-bold">⭐ 4.7</div>
                                </div>
                            </div>
                        </div>

                        <div className="card text-center p-6">
                            <h4 className="font-semibold">Mood Matching <span className='text-yellow-500'> Performance</span></h4>
                            <div className="mt-4 grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-sm text-white/70">Successful Matches</div>
                                    <div className="text-xl font-bold">1,284</div>
                                    <div className="text-xs text-green-400 mt-1">∿ 87% success rate</div>
                                </div>
                                <div>
                                    <div className="text-sm text-white/70">Avg. Match Time</div>
                                    <div className="text-xl font-bold">2.3m</div>
                                    <div className="text-xs text-white/70 mt-1">Time to find Match</div>
                                </div>
                                <div>
                                    <div className="text-sm text-white/70">Repeat Matches</div>
                                    <div className="text-xl font-bold">73%</div>
                                </div>
                                <div>
                                    <div className="text-sm text-white/70">Avg. Rating</div>
                                    <div className="text-xl font-bold">⭐ 4.6</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* add Routes for nested dashboard pages */}
                <Routes>
                    <Route path="recent-trends" element={<RecentTrend data={data} />} />
                </Routes>
            </div>
        </div>
    )
}
