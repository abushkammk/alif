import React, { useState } from 'react';
// Иконки я уже добавил в прошлый раз, они здесь остаются
import { IoClose, IoPaperPlaneOutline, IoEllipsisVertical, IoAttachOutline, IoHappyOutline } from 'react-icons/io5';

import avatar from '../assets/avatar.jpg'; // Assuming you have an avatar image

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white w-80 h-[28rem] rounded-xl shadow-2xl flex flex-col transition-all">
          {/* Header */}
          <div className="bg-yellow-400 p-4 rounded-t-xl flex justify-between items-center">
            <div className="flex items-center">
              <div className=" w-10 h-10 rounded-full flex items-center justify-center mr-3 border-2 border-white">
                <img src={avatar} alt="Avatar" className="w-full h-full rounded-full" />
              </div>
              <div>
                <p className="font-bold text-gray-800">Гюльчатай</p>
                <p className="text-sm text-gray-700">Оператор</p>
              </div>
            </div>
            <button onClick={toggleChat} className="text-gray-700 hover:text-black">
              <IoClose size={24} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
            <div className="flex items-start mb-4">
              <div className=" w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                 <img src={avatar} alt="Avatar" className="w-full h-full rounded-full" />
              </div>
              <div className="bg-gray-200 p-3 rounded-lg max-w-[80%]">
                <p className="text-sm text-gray-800">Assalomu alaykum 😊</p>
                <p className="text-sm text-gray-800 mt-1">Sizga qanday yordam bera olamiz?</p>
                <p className="text-right text-xs text-gray-500 mt-2">9:50</p>
              </div>
            </div>
            {/* Quick Replies */}
            <div className="flex flex-col items-end mt-4">
                <button className="bg-white border border-green-400 text-green-500 px-4 py-2 rounded-full mb-2 text-sm hover:bg-green-500 hover:text-white hover:shadow-md ">
                    Buyurtma qoldirish tartibi?
                </button>
                <button className="bg-white border border-green-400 text-green-500 px-4 py-2 rounded-full mb-2 text-sm hover:bg-green-500 hover:text-white hover:shadow-md ">
                    Yetkazib berish
                </button>
                 <button className="bg-white border border-green-400 text-green-500 px-4 py-2 rounded-full text-sm hover:bg-green-500 hover:text-white hover:shadow-md ">
                    Условия рассрочки
                </button>
            </div>
          </div>

          {/* Input */}
          <div className="p-3 border-t bg-white rounded-b-xl">
            {/* Ряд с инпутом и кнопкой отправки */}
            <div className="flex items-center">
              <input 
                type="text" 
                placeholder="Введите сообщение"
                // Я убрал класс 'border', как вы просили, и добавил фон, чтобы поле было видно
                className="flex-1 px-4 py-2 rounded-full focus:outline-none "
              />
              <button className="ml-3 text-gray-500 ">
                <IoPaperPlaneOutline size={24} />
              </button>
            </div>
            {/* Ряд с иконками под инпутом */}
            <div className="flex items-center mt-2 px-2">
                <button className="text-gray-500 hover:bg-gray-200 rounded-md p-1">
                    <IoEllipsisVertical size={22} />
                </button>
                <button className="text-gray-500 hover:bg-gray-200 rounded-md p-1">
                    <IoAttachOutline size={22} />
                </button>
                <button className="text-gray-500 hover:bg-gray-200 rounded-md p-1">
                    <IoHappyOutline size={22} />
                </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      {!isOpen && (
        <button 
          onClick={toggleChat} 
          className="bg-yellow-400 cursor-pointer text-gray-800 font-bold px-4 py-2 rounded-tr-[25px] rounded-tl-[5px]  flex items-center justify-center  mb-[-20px]"
          style={{ background: 'linear-gradient(to right, #ffeb3b, #fbc02d 70%, #4caf50 100%)' }}
        >
          Murojaat uchun / Для обращений
        </button>
      )}
    </div>
  );
};

export default ChatWidget;