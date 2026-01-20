import React, { useReducer } from 'react'
import reducer from './UseReducer/Reducer'
import intialState from './UseReducer/intialState'

const App = () => {
  const [state, dispatch] = useReducer(reducer, intialState)

  const HandelClick = (actionType) => {
    dispatch({ type: actionType })
  }

  return (
    <div className="min-h-screen flex items-center justify-center  bg-teal-400 from-indigo-600 to-purple-700 px-4">
      
      <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md text-center">
        
        
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
          {state.Name}
        </h1>

        {/* Counter Box */}
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          
          {/* Minus Button */}
          <button
            onClick={() => HandelClick("SUB")}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-red-500 text-white text-xl font-bold
                       hover:bg-red-600 active:scale-95 transition-all duration-200"
          >
            −
          </button>

          {/* Count */}
          <span className="text-2xl sm:text-3xl font-semibold text-gray-700 w-16 text-center">
            {state.count}
          </span>

          {/* Plus Button */}
          <button
            onClick={() => HandelClick("ADD")}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-green-500 text-white text-xl font-bold
                       hover:bg-green-600 active:scale-95 transition-all duration-200"
          >
            +
          </button>
        </div>

        {/* Reset Button */}
        <button
          onClick={() => HandelClick("RESET")}
          className="mt-6 w-full py-3 rounded-xl bg-gray-800 text-white font-medium
                     hover:bg-gray-900 active:scale-95 transition-all duration-200"
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default App
