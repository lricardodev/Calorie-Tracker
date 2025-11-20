import { useState, ChangeEvent, FormEvent, Dispatch, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { v4 as uuidv4 } from 'uuid'
import { categories } from "../data/categories"
import type { Activity } from "../types"
import { ActivityActions, ActivityState } from "../reducers/activity-reducer"

type FormProps = {
  dispatch: Dispatch<ActivityActions>,
  state: ActivityState
}

const initialState : Activity = {
  id: uuidv4(),
  category: 1,
  name: '',
  calories: 0
}

export default function Form({dispatch, state} : FormProps) {

  const [activity, setActivity] = useState<Activity>(initialState)

  useEffect(() => {
    if(state.activeId) {
      const selectedActivity = state.activities.find( stateActivity => stateActivity.id === state.activeId )
      if(selectedActivity) {
        setActivity(selectedActivity)
      } else {
        // Si la actividad fue eliminada, resetear el formulario
        setActivity({
          ...initialState,
          id: uuidv4()
        })
      }
    } else {
      // Si no hay activeId, resetear el formulario
      setActivity({
        ...initialState,
        id: uuidv4()
      })
    }
  }, [state.activeId, state.activities])

  const handleChange = (e: ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLInputElement>) => {
    const isNumberField = ['category', 'calories'].includes(e.target.id)

    setActivity({
      ...activity,
      [e.target.id]: isNumberField ? +e.target.value : e.target.value
    })
  }

  const isValidActivity = () => {
    const { name, calories } = activity
    return name.trim() !== '' && calories > 0
  }
 
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    dispatch({type: 'save-activity', payload: {newActivity: activity}}) 
    setActivity({
      ...initialState,
      id: uuidv4()
    })
  }

  const isFood = activity.category === 1

  return (
    <motion.form 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-3xl p-8 md:p-12 shadow-2xl space-y-6"
      onSubmit={handleSubmit}
    >
      <div className="text-center mb-8">
        <motion.h2 
          className="text-3xl md:text-4xl font-extrabold mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">
            {isFood ? '🍽️ Agregar Comida' : '💪 Agregar Ejercicio'}
          </span>
        </motion.h2>
        <p className="text-slate-600 text-sm">Registra tus calorías diarias</p>
      </div>

      <div className="space-y-2">
          <label htmlFor="category" className="block text-sm font-bold text-slate-700 uppercase tracking-wide">
            Categoría
          </label>
          <motion.select
            whileFocus={{ scale: 1.02 }}
            className="w-full p-4 rounded-xl border-2 border-slate-200 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all duration-300 outline-none font-medium text-slate-700 cursor-pointer"
            id="category"
            value={activity.category}
            onChange={handleChange}
          >
            {categories.map(category => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>
            ))}
          </motion.select>
      </div>

      <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-bold text-slate-700 uppercase tracking-wide">
            Actividad
          </label>
          <motion.input
            whileFocus={{ scale: 1.02 }}
            id="name"
            type="text"
            className="w-full p-4 rounded-xl border-2 border-slate-200 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all duration-300 outline-none placeholder:text-slate-400"
            placeholder={isFood ? "Ej: Ensalada, Pollo a la plancha, Jugo de naranja..." : "Ej: Correr, Pesas, Bicicleta, Natación..."}
            value={activity.name}
            onChange={handleChange}
          />
      </div>

      <div className="space-y-2">
          <label htmlFor="calories" className="block text-sm font-bold text-slate-700 uppercase tracking-wide">
            Calorías
          </label>
          <motion.input
            whileFocus={{ scale: 1.02 }}
            id="calories"
            type="number"
            min="0"
            step="1"
            className="w-full p-4 rounded-xl border-2 border-slate-200 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all duration-300 outline-none placeholder:text-slate-400"
            placeholder="Ej: 300, 500, 750..."
            value={activity.calories || ''}
            onChange={handleChange}
          />
      </div>

      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`w-full p-4 rounded-xl font-bold uppercase text-white cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed shadow-lg transition-all duration-300 ${
          isFood 
            ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700' 
            : 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700'
        }`}
        disabled={!isValidActivity()}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={`${isFood ? 'food' : 'exercise'}-${state.activeId ? 'edit' : 'new'}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            {state.activeId 
              ? (isFood ? 'Actualizar Comida' : 'Actualizar Ejercicio')
              : (isFood ? 'Guardar Comida' : 'Guardar Ejercicio')
            }
          </motion.span>
        </AnimatePresence>
      </motion.button>

    </motion.form>
  )
}
