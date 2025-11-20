import { useReducer, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import Form from "./components/Form"
import { activityReducer, initialState } from './reducers/activity-reducer'
import ActivityList from './components/ActivityList'
import CalorieTracker from './components/CalorieTracker'

function App() {

    const [state, dispatch] = useReducer(activityReducer, initialState)

    useEffect(() => {
        localStorage.setItem('activities', JSON.stringify(state.activities))
        console.log('Datos guardados en localStorage:', state.activities)
    }, [state.activities])

    const canRestartApp = useMemo(() => state.activities.length > 0, [state.activities])
    
    return (
        <div className="min-h-screen">
            <motion.header 
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="glass-dark sticky top-0 z-50 p-6 shadow-lg"
            >
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <h1 className="text-3xl md:text-3xl font-extrabold text-white drop-shadow">
                        Contador de calorías
                    </h1>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className='bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 px-6 py-3 font-bold uppercase text-white cursor-pointer rounded-xl text-sm disabled:opacity-30 disabled:cursor-not-allowed shadow-lg transition-all duration-300'
                        disabled={!canRestartApp}
                        onClick={() => dispatch({type: 'restart-app'})}
                    >
                        Reiniciar App
                    </motion.button>
                </div>
            </motion.header>
            
            <section className="py-16 px-5 bg-gradient-to-br from-emerald-500 via-cyan-500 to-blue-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Form 
                            dispatch={dispatch}
                            state={state}
                        />
                    </motion.div>
                </div>
            </section>

            <section className='py-16 px-5 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative'>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_50%)]"></div>
                <div className='max-w-6xl mx-auto relative z-10'>
                    <CalorieTracker 
                        activities={state.activities}
                    />
                </div>
            </section>

            <section className="py-16 px-5 mx-auto max-w-6xl">
                <ActivityList 
                    activities={state.activities}
                    dispatch={dispatch}
                    activeId={state.activeId}
                />
            </section>
        </div>
    )
}

export default App
