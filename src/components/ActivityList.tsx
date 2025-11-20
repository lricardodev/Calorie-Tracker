import { useMemo, Dispatch, useState, useEffect, ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity } from "../types";
import { categories } from "../data/categories";
import {
  PencilSquareIcon,
  XCircleIcon,
  CheckIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { ActivityActions } from "../reducers/activity-reducer";

type ActivityListProps = {
  activities: Activity[];
  dispatch: Dispatch<ActivityActions>;
  activeId: Activity["id"];
};

export default function ActivityList({
  activities,
  dispatch,
  activeId,
}: ActivityListProps) {
  const categoryName = useMemo(
    () => (category: Activity["category"]) =>
      categories.map((cat) => (cat.id === category ? cat.name : "")),
    []
  );

  const isEmptyActivities = useMemo(
    () => activities.length === 0,
    [activities]
  );

  // Componente para la tarjeta editable
  const EditableActivityCard = ({ activity }: { activity: Activity }) => {
    const [editedActivity, setEditedActivity] = useState<Activity>(activity);

    useEffect(() => {
      setEditedActivity(activity);
    }, [activity]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const isNumberField = e.target.id === "calories";
      setEditedActivity({
        ...editedActivity,
        [e.target.id]: isNumberField ? +e.target.value : e.target.value,
      });
    };

    const handleSave = () => {
      if (editedActivity.name.trim() !== "" && editedActivity.calories > 0) {
        dispatch({
          type: "save-activity",
          payload: { newActivity: editedActivity },
        });
      }
    };

    const handleCancel = () => {
      dispatch({ type: "set-activeId", payload: { id: "" } });
    };

    const isFood = editedActivity.category === 1;
    const categoryLabel = categoryName(+editedActivity.category).filter(
      Boolean
    )[0];

    return (
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="glass rounded-2xl p-6 shadow-2xl border-2 border-emerald-400 relative overflow-hidden"
      >
        <div
          className={`absolute top-0 right-0 px-4 py-1.5 rounded-bl-2xl text-xs font-bold text-white ${
            isFood
              ? "bg-gradient-to-r from-emerald-500 to-teal-600"
              : "bg-gradient-to-r from-orange-500 to-red-600"
          }`}
        >
          {categoryLabel}
        </div>

        <div className="mt-6 space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide">
              Actividad
            </label>
            <input
              id="name"
              type="text"
              value={editedActivity.name}
              onChange={handleChange}
              className="w-full p-2 rounded-lg border-2 border-slate-200 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all duration-200 outline-none text-slate-800 font-semibold"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide">
              Calorías
            </label>
            <div className="flex items-baseline gap-2">
              <input
                id="calories"
                type="number"
                min="0"
                step="1"
                value={editedActivity.calories || ""}
                onChange={handleChange}
                className={`w-32 p-2 rounded-lg border-2 border-slate-200 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all duration-200 outline-none text-2xl font-black ${
                  isFood ? "text-emerald-600" : "text-orange-600"
                }`}
              />
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                Calorías
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6 pt-4 border-t border-slate-200">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
            disabled={
              editedActivity.name.trim() === "" || editedActivity.calories <= 0
            }
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-colors duration-200"
            aria-label="Guardar cambios"
          >
            <CheckIcon className="h-5 w-5" />
            <span className="text-sm">Guardar</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCancel}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition-colors duration-200"
            aria-label="Cancelar edición"
          >
            <XMarkIcon className="h-5 w-5" />
            <span className="text-sm">Cancelar</span>
          </motion.button>
        </div>
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-slate-800 text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <span className="bg-gradient-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent">
          📋 Comida y Actividades
        </span>
      </motion.h2>

      <AnimatePresence mode="popLayout">
        {isEmptyActivities ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center py-20"
          >
            <h1 className="text-4xl text-slate-500 font-medium">
              No hay actividades aún...
            </h1>
            <p className="text-xl text-slate-400 mt-2">
              Agrega tu primera comida o ejercicio arriba
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.map((activity, index) => {
              const isFood = activity.category === 1;
              const categoryLabel = categoryName(+activity.category).filter(
                Boolean
              )[0];
              const isEditing = activeId === activity.id;

              if (isEditing) {
                return (
                  <EditableActivityCard key={activity.id} activity={activity} />
                );
              }

              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, x: -100 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="glass rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
                >
                  <div
                    className={`absolute top-0 right-0 px-4 py-1.5 rounded-bl-2xl text-xs font-bold text-white ${
                      isFood
                        ? "bg-gradient-to-r from-emerald-500 to-teal-600"
                        : "bg-gradient-to-r from-orange-500 to-red-600"
                    }`}
                  >
                    {categoryLabel}
                  </div>

                  <div className="mt-6 space-y-4">
                    <h3 className="text-xl font-bold text-slate-800 line-clamp-2">
                      {activity.name}
                    </h3>

                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-4xl font-black ${
                          isFood ? "text-emerald-600" : "text-orange-600"
                        }`}
                      >
                        {activity.calories}
                      </span>
                      <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                        Calorías
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6 pt-4 border-t border-slate-200">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() =>
                        dispatch({
                          type: "set-activeId",
                          payload: { id: activity.id },
                        })
                      }
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition-colors duration-200"
                      aria-label="Editar actividad"
                    >
                      <PencilSquareIcon className="h-5 w-5" />
                      <span className="text-sm">Editar</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() =>
                        dispatch({
                          type: "delete-activity",
                          payload: { id: activity.id },
                        })
                      }
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-semibold transition-colors duration-200"
                      aria-label="Eliminar actividad"
                    >
                      <XCircleIcon className="h-5 w-5" />
                      <span className="text-sm">Eliminar</span>
                    </motion.button>
                  </div>

                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 ${
                      isFood
                        ? "bg-gradient-to-r from-emerald-500 to-teal-600"
                        : "bg-gradient-to-r from-orange-500 to-red-600"
                    } transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}
                  ></div>
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
