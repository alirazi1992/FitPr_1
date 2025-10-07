import React, { useState } from 'react';
import Button from '../../../components/UI/Button';
import { Search, Send, Paperclip, MoreVertical, Phone, Video } from 'lucide-react';
const ClientMessages: React.FC = () => {
  const [activeChat, setActiveChat] = useState<number>(1);
  const [message, setMessage] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  // Mock data for conversations
  const conversations = [{
    id: 1,
    name: 'علی محمدی',
    role: 'مربی بدنسازی',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    lastMessage: 'سلام، برنامه تمرینی این هفته رو براتون ارسال کردم',
    time: '12:30',
    unread: 2,
    online: true,
    messages: [{
      id: 1,
      sender: 'them',
      text: 'سلام، حالتون چطوره؟',
      time: '10:30'
    }, {
      id: 2,
      sender: 'me',
      text: 'سلام، ممنون خوبم. شما خوبید؟',
      time: '10:32'
    }, {
      id: 3,
      sender: 'them',
      text: 'منم خوبم، ممنون. برنامه تمرینی این هفته رو آماده کردم',
      time: '10:35'
    }, {
      id: 4,
      sender: 'them',
      text: 'میخواستم بدونم پیشرفت هفته قبل چطور بود؟',
      time: '10:36'
    }, {
      id: 5,
      sender: 'me',
      text: 'عالی بود! تونستم همه تمرین‌ها رو انجام بدم و احساس قدرت بیشتری دارم',
      time: '10:40'
    }, {
      id: 6,
      sender: 'them',
      text: 'خیلی عالیه! پس برنامه این هفته رو یکم سنگین‌تر کردم',
      time: '10:45'
    }, {
      id: 7,
      sender: 'them',
      text: 'سلام، برنامه تمرینی این هفته رو براتون ارسال کردم',
      time: '12:30'
    }]
  }, {
    id: 2,
    name: 'سارا احمدی',
    role: 'متخصص تغذیه',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    lastMessage: 'لطفاً لیست غذاهایی که این هفته مصرف کردید رو برام بفرستید',
    time: 'دیروز',
    unread: 0,
    online: false,
    messages: [{
      id: 1,
      sender: 'me',
      text: 'سلام خانم احمدی، من برای مشاوره تغذیه مزاحم شدم',
      time: 'دیروز، 14:20'
    }, {
      id: 2,
      sender: 'them',
      text: 'سلام، بله بفرمایید',
      time: 'دیروز، 14:25'
    }, {
      id: 3,
      sender: 'them',
      text: 'لطفاً لیست غذاهایی که این هفته مصرف کردید رو برام بفرستید',
      time: 'دیروز، 14:30'
    }]
  }, {
    id: 3,
    name: 'محمد رضایی',
    role: 'مربی یوگا',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e6349?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    lastMessage: 'کلاس فردا ساعت ۱۸ برگزار میشه',
    time: '2 روز پیش',
    unread: 0,
    online: true,
    messages: [{
      id: 1,
      sender: 'them',
      text: 'سلام، کلاس فردا ساعت ۱۸ برگزار میشه',
      time: '2 روز پیش، 09:15'
    }]
  }];
  const filteredConversations = conversations.filter(conv => conv.name.toLowerCase().includes(searchQuery.toLowerCase()));
  const activeConversation = conversations.find(conv => conv.id === activeChat);
  const handleSendMessage = () => {
    if (message.trim() === '') return;
    // In a real app, this would send the message to an API
    // For now, we'll just clear the input
    setMessage('');
  };
  return <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden">
      <div className="h-[700px] flex">
        {/* Conversation list */}
        <div className="w-full md:w-1/3 lg:w-1/4 border-l border-secondary-200 dark:border-secondary-700">
          <div className="p-4 border-b border-secondary-200 dark:border-secondary-700">
            <div className="relative">
              <input type="text" placeholder="جستجوی گفتگوها..." className="w-full py-2 px-4 pl-10 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 h-5 w-5" />
            </div>
          </div>
          <div className="h-[calc(700px-73px)] overflow-y-auto">
            {filteredConversations.length > 0 ? filteredConversations.map(conv => <div key={conv.id} className={`p-4 cursor-pointer ${activeChat === conv.id ? 'bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-secondary-50 dark:hover:bg-secondary-700/50'}`} onClick={() => setActiveChat(conv.id)}>
                  <div className="flex items-center">
                    <div className="relative">
                      <img src={conv.image} alt={conv.name} className="h-12 w-12 rounded-full object-cover" />
                      {conv.online && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white dark:border-secondary-800"></span>}
                    </div>
                    <div className="mr-3 flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium text-secondary-900 dark:text-white truncate">
                          {conv.name}
                        </h4>
                        <span className="text-xs text-secondary-500 dark:text-secondary-400">
                          {conv.time}
                        </span>
                      </div>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400 truncate">
                        {conv.role}
                      </p>
                      <div className="flex justify-between items-center mt-1">
                        <p className="text-sm text-secondary-600 dark:text-secondary-400 truncate">
                          {conv.lastMessage}
                        </p>
                        {conv.unread > 0 && <span className="ml-2 flex-shrink-0 h-5 w-5 bg-primary-600 rounded-full text-white text-xs flex items-center justify-center">
                            {conv.unread}
                          </span>}
                      </div>
                    </div>
                  </div>
                </div>) : <div className="p-4 text-center text-secondary-600 dark:text-secondary-400">
                هیچ گفتگویی یافت نشد
              </div>}
          </div>
        </div>
        {/* Chat area */}
        <div className="hidden md:flex flex-col flex-1">
          {activeConversation ? <>
              {/* Chat header */}
              <div className="p-4 border-b border-secondary-200 dark:border-secondary-700 flex justify-between items-center">
                <div className="flex items-center">
                  <div className="relative">
                    <img src={activeConversation.image} alt={activeConversation.name} className="h-10 w-10 rounded-full object-cover" />
                    {activeConversation.online && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-white dark:border-secondary-800"></span>}
                  </div>
                  <div className="mr-3">
                    <h4 className="font-medium text-secondary-900 dark:text-white">
                      {activeConversation.name}
                    </h4>
                    <p className="text-xs text-secondary-600 dark:text-secondary-400">
                      {activeConversation.online ? 'آنلاین' : 'آفلاین'}
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2 space-x-reverse">
                  <button className="p-2 rounded-full hover:bg-secondary-100 dark:hover:bg-secondary-700">
                    <Phone className="h-5 w-5 text-secondary-600 dark:text-secondary-400" />
                  </button>
                  <button className="p-2 rounded-full hover:bg-secondary-100 dark:hover:bg-secondary-700">
                    <Video className="h-5 w-5 text-secondary-600 dark:text-secondary-400" />
                  </button>
                  <button className="p-2 rounded-full hover:bg-secondary-100 dark:hover:bg-secondary-700">
                    <MoreVertical className="h-5 w-5 text-secondary-600 dark:text-secondary-400" />
                  </button>
                </div>
              </div>
              {/* Messages */}
              <div className="flex-1 p-4 overflow-y-auto flex flex-col-reverse">
                <div className="space-y-4">
                  {[...activeConversation.messages].reverse().map(msg => <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                      {msg.sender !== 'me' && <img src={activeConversation.image} alt={activeConversation.name} className="h-8 w-8 rounded-full object-cover ml-2" />}
                      <div className={`max-w-[70%] ${msg.sender === 'me' ? 'bg-primary-500 text-white rounded-l-lg rounded-tr-lg' : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-900 dark:text-white rounded-r-lg rounded-tl-lg'} p-3`}>
                        <p>{msg.text}</p>
                        <p className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-primary-100' : 'text-secondary-500 dark:text-secondary-400'} text-left`}>
                          {msg.time}
                        </p>
                      </div>
                    </div>)}
                </div>
              </div>
              {/* Message input */}
              <div className="p-4 border-t border-secondary-200 dark:border-secondary-700">
                <div className="flex items-center">
                  <button className="p-2 rounded-full hover:bg-secondary-100 dark:hover:bg-secondary-700">
                    <Paperclip className="h-5 w-5 text-secondary-600 dark:text-secondary-400" />
                  </button>
                  <div className="flex-1 mx-2">
                    <input type="text" placeholder="پیام خود را بنویسید..." className="w-full py-2 px-4 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => {
                  if (e.key === 'Enter') {
                    handleSendMessage();
                  }
                }} />
                  </div>
                  <button className={`p-2 rounded-full ${message.trim() ? 'bg-primary-500 text-white hover:bg-primary-600' : 'bg-secondary-200 dark:bg-secondary-700 text-secondary-500 dark:text-secondary-400'}`} onClick={handleSendMessage} disabled={!message.trim()}>
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </> : <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto h-16 w-16 rounded-full bg-secondary-100 dark:bg-secondary-700 flex items-center justify-center mb-4">
                  <MessageSquare className="h-8 w-8 text-secondary-500 dark:text-secondary-400" />
                </div>
                <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
                  پیام‌های شما
                </h3>
                <p className="text-secondary-600 dark:text-secondary-400 mb-6 max-w-md mx-auto">
                  با انتخاب یک گفتگو از لیست، می‌توانید پیام‌های خود را مشاهده
                  کنید.
                </p>
              </div>
            </div>}
        </div>
      </div>
    </div>;
};
export default ClientMessages;