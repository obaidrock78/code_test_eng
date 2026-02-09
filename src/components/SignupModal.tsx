import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setUsername } from '../store/userSlice';

const SignupModal = () => {
  const [name, setName] = useState('');
  const dispatch = useDispatch();

  return (
    <div className="fixed inset-0 bg-gray-500/80 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-2xl w-full max-w-[500px] shadow-xl">
        <h2 className="text-xl font-bold mb-6">Welcome to CodeLeap network!</h2>
        <p className="text-sm mb-2">Please enter your username</p>
        <input 
          className="w-full border border-gray-400 rounded-lg p-2 mb-4 outline-none focus:ring-1 focus:ring-blue-500"
          placeholder="John doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="flex justify-end">
          <button 
            disabled={!name.trim()}
            onClick={() => dispatch(setUsername(name))}
            className="bg-[#7695EC] text-white px-8 py-2 rounded-lg font-bold disabled:bg-gray-300"
          >
            ENTER
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignupModal;