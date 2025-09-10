import React, { useState, useEffect } from 'react';
import { MapPin, Filter, Route, Users, Package, Clock, CheckCircle, AlertCircle, Eye, EyeOff } from 'lucide-react';

const OzonDeliveryMap = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [userRole, setUserRole] = useState('courier');
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [hideDelivered, setHideDelivered] = useState(false);

  // Реальные данные в формате Ozon
  const mockOrders = [
    {
      id: '1234567890-208',
      shortId: '0208',
      article: 'Х2 кор зел',
      title: '0208 Х2 кор зел',
      address: 'Москва, Отрадная улица, 2',
      district: 'СВАО',
      status: 'new',
      customerName: 'Исаева Татьяна',
      phone: '+7 968 757-98-78',
      deliveryCost: 850,
      coordinates: [55.865, 37.610],
      deliveryDateStart: '27 июн',
      deliveryDateEnd: '1 июл',
      deliveryTimeWindow: '10:00-18:00',
      courier: null,
      createdAt: new Date('2024-06-25T10:00:00')
    },
    {
      id: '1234567890-156',
      shortId: '0156',
      article: 'Телефон Samsung',
      title: '0156 Телефон Samsung',
      address: 'Москва, Ленинский проспект, 45',
      district: 'ЮЗАО',
      status: 'assigned',
      customerName: 'Петров Андрей Викторович',
      phone: '+7 925 123-45-67',
      deliveryCost: 650,
      coordinates: [55.698, 37.562],
      deliveryDateStart: '26 июн',
      deliveryDateEnd: '28 июн',
      deliveryTimeWindow: '14:00-20:00',
      courier: 'Курьер #1',
      createdAt: new Date('2024-06-24T15:30:00')
    },
    {
      id: '1234567890-342',
      shortId: '0342',
      article: 'Кроссовки Nike',
      title: '0342 Кроссовки Nike',
      address: 'Москва, улица Тверская, 12',
      district: 'ЦАО',
      status: 'delivered',
      customerName: 'Сидорова Елена',
      phone: '+7 916 789-01-23',
      deliveryCost: 500,
      coordinates: [55.761, 37.614],
      deliveryDateStart: '25 июн',
      deliveryDateEnd: '26 июн',
      deliveryTimeWindow: '12:00-16:00',
      courier: 'Курьер #2',
      createdAt: new Date('2024-06-24T09:00:00')
    },
    {
      id: '1234567890-789',
      shortId: '0789',
      article: 'Чехол iPhone',
      title: '0789 Чехол iPhone',
      address: 'Москва, Кутузовский проспект, 33',
      district: 'ЗАО',
      status: 'problem',
      customerName: 'Козлов Михаил',
      phone: '+7 903 456-78-90',
      deliveryCost: 750,
      coordinates: [55.740, 37.520],
      deliveryDateStart: '24 июн',
      deliveryDateEnd: '26 июн',
      deliveryTimeWindow: '09:00-13:00',
      courier: 'Курьер #1',
      createdAt: new Date('2024-06-23T14:00:00')
    },
    {
      id: '1234567890-445',
      shortId: '0445',
      article: 'Наушники Sony',
      title: '0445 Наушники Sony',
      address: 'Москва, проспект Мира, 78',
      district: 'СВАО',
      status: 'new',
      customerName: 'Морозова Анна Сергеевна',
      phone: '+7 977 234-56-78',
      deliveryCost: 600,
      coordinates: [55.785, 37.640],
      deliveryDateStart: '27 июн',
      deliveryDateEnd: '29 июн',
      deliveryTimeWindow: '16:00-22:00',
      courier: null,
      createdAt: new Date('2024-06-25T16:00:00')
    },
    {
      id: '1234567890-923',
      shortId: '0923',
      article: 'Планшет iPad',
      title: '0923 Планшет iPad',
      address: 'Москва, Варшавское шоссе, 89',
      district: 'ЮАО',
      status: 'assigned',
      customerName: 'Волков Дмитрий',
      phone: '+7 985 678-90-12',
      deliveryCost: 900,
      coordinates: [55.650, 37.600],
      deliveryDateStart: '26 июн',
      deliveryDateEnd: '30 июн',
      deliveryTimeWindow: '11:00-17:00',
      courier: 'Курьер #3',
      createdAt: new Date('2024-06-25T11:00:00')
    }
  ];

  // Функция для определения просроченных заказов
  const isOrderOverdue = (order) => {
    const now = new Date();
    const endDate = new Date(2024, 5, parseInt(order.deliveryDateEnd.split(' ')[0])); // Примерное преобразование
    return now > endDate && order.status !== 'delivered';
  };

  // Обновляем статусы просроченных заказов
  const updateOrderStatuses = (orders) => {
    return orders.map(order => ({
      ...order,
      status: isOrderOverdue(order) ? 'problem' : order.status
    }));
  };

  useEffect(() => {
    const updatedOrders = updateOrderStatuses(mockOrders);
    setOrders(updatedOrders);
    setFilteredOrders(updatedOrders);
  }, []);

  useEffect(() => {
    let filtered = orders;
    
    // Фильтр по скрытию доставленных
    if (hideDelivered) {
      filtered = filtered.filter(order => order.status !== 'delivered');
    }
    
    if (selectedDistrict !== 'all') {
      filtered = filtered.filter(order => order.district === selectedDistrict);
    }
    
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(order => order.status === selectedStatus);
    }
    
    setFilteredOrders(filtered);
  }, [selectedDistrict, selectedStatus, orders, hideDelivered]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return '#ef4444'; // красный
      case 'assigned': return '#eab308'; // желтый
      case 'delivered': return '#22c55e'; // зеленый
      case 'problem': return '#3b82f6'; // синий
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'new': return <Package className="w-4 h-4" />;
      case 'assigned': return <Clock className="w-4 h-4" />;
      case 'delivered': return <CheckCircle className="w-4 h-4" />;
      case 'problem': return <AlertCircle className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'new': return 'Новый заказ';
      case 'assigned': return 'Назначен курьеру';
      case 'delivered': return 'Доставлен';
      case 'problem': return 'Просрочен';
      default: return 'Неизвестно';
    }
  };

  const districts = [...new Set(orders.map(order => order.district))];

  const handleOrderClick = (order) => {
    setSelectedOrder(order);
  };

  const toggleOrderSelection = (orderId) => {
    setSelectedOrders(prev => 
      prev.includes(orderId) 
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const buildRoute = () => {
    if (selectedOrders.length < 2) {
      alert('Выберите минимум 2 заказа для построения маршрута');
      return;
    }
    alert(`Построение маршрута для ${selectedOrders.length} заказов`);
  };

  const getStats = () => {
    const stats = {
      total: filteredOrders.length,
      new: filteredOrders.filter(o => o.status === 'new').length,
      assigned: filteredOrders.filter(o => o.status === 'assigned').length,
      delivered: filteredOrders.filter(o => o.status === 'delivered').length,
      problem: filteredOrders.filter(o => o.status === 'problem').length
    };
    return stats;
  };

  const stats = getStats();

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Левая панель */}
      <div className="w-80 bg-white shadow-lg flex flex-col">
        {/* Заголовок */}
        <div className="p-4 border-b bg-blue-600 text-white">
          <h1 className="text-lg font-bold">Карта заказов Ozon</h1>
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => setUserRole('courier')}
              className={`px-3 py-1 rounded text-sm ${userRole === 'courier' ? 'bg-blue-800' : 'bg-blue-500'}`}
            >
              Курьер
            </button>
            <button
              onClick={() => setUserRole('manager')}
              className={`px-3 py-1 rounded text-sm ${userRole === 'manager' ? 'bg-blue-800' : 'bg-blue-500'}`}
            >
              Менеджер
            </button>
          </div>
        </div>

        {/* Статистика */}
        <div className="p-4 border-b">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="bg-gray-50 p-2 rounded">
              <div className="text-gray-600">Всего заказов</div>
              <div className="font-bold text-lg">{stats.total}</div>
            </div>
            <div className="bg-red-50 p-2 rounded">
              <div className="text-red-600">Новые</div>
              <div className="font-bold text-lg text-red-600">{stats.new}</div>
            </div>
            <div className="bg-yellow-50 p-2 rounded">
              <div className="text-yellow-600">В работе</div>
              <div className="font-bold text-lg text-yellow-600">{stats.assigned}</div>
            </div>
            <div className="bg-blue-50 p-2 rounded">
              <div className="text-blue-600">Просрочены</div>
              <div className="font-bold text-lg text-blue-600">{stats.problem}</div>
            </div>
          </div>
        </div>

        {/* Фильтры */}
        <div className="p-4 border-b">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4" />
            <span className="font-medium">Фильтры</span>
          </div>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Район</label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full p-2 border rounded"
              >
                <option value="all">Все районы</option>
                {districts.map(district => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Статус</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full p-2 border rounded"
              >
                <option value="all">Все статусы</option>
                <option value="new">Новые</option>
                <option value="assigned">Назначенные</option>
                <option value="delivered">Доставленные</option>
                <option value="problem">Просроченные</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setHideDelivered(!hideDelivered)}
                className={`flex items-center gap-2 px-3 py-2 rounded text-sm transition-colors ${
                  hideDelivered ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                }`}
              >
                {hideDelivered ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {hideDelivered ? 'Показать доставленные' : 'Скрыть доставленные'}
              </button>
            </div>
          </div>
        </div>

        {/* Построение маршрута */}
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">Маршрут</span>
            <span className="text-sm text-gray-500">{selectedOrders.length} выбрано</span>
          </div>
          <button
            onClick={buildRoute}
            disabled={selectedOrders.length < 2}
            className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 disabled:bg-gray-300 flex items-center justify-center gap-2"
          >
            <Route className="w-4 h-4" />
            Построить маршрут
          </button>
        </div>

        {/* Список заказов */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            <h3 className="font-medium mb-3">Заказы ({filteredOrders.length})</h3>
            <div className="space-y-2">
              {filteredOrders.map(order => (
                <div
                  key={order.id}
                  className={`p-3 border rounded cursor-pointer transition-colors ${
                    selectedOrder?.id === order.id ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => handleOrderClick(order)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getStatusColor(order.status) }}
                        />
                        <span className="font-medium text-sm">{order.title}</span>
                      </div>
                      <div className="text-sm text-gray-600 mb-1">{order.address}</div>
                      <div className="text-sm text-gray-500">{order.district}</div>
                      <div className="text-xs text-gray-500">{order.deliveryDateStart} — {order.deliveryDateEnd}</div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(order.id)}
                        onChange={() => toggleOrderSelection(order.id)}
                        onClick={(e) => e.stopPropagation()}
                        className="w-4 h-4"
                      />
                      <div className="text-xs text-gray-500">{order.deliveryTimeWindow}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Основная область с картой */}
      <div className="flex-1 flex flex-col">
        {/* Карта */}
        <div className="flex-1 relative">
          {/* Простой фон карты */}
          <div className="w-full h-full bg-gradient-to-br from-blue-50 to-green-50 relative">
            
            {/* Сетка улиц */}
            <svg className="absolute inset-0 w-full h-full opacity-20">
              <defs>
                <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* Районы */}
            <div className="absolute top-16 left-16 w-40 h-32 bg-red-100 opacity-40 rounded-xl border-2 border-red-200">
              <div className="p-2 text-red-700 text-sm font-medium">СВАО</div>
            </div>
            <div className="absolute top-20 right-20 w-36 h-28 bg-blue-100 opacity-40 rounded-xl border-2 border-blue-200">
              <div className="p-2 text-blue-700 text-sm font-medium">ЦАО</div>
            </div>
            <div className="absolute bottom-24 left-20 w-44 h-36 bg-green-100 opacity-40 rounded-xl border-2 border-green-200">
              <div className="p-2 text-green-700 text-sm font-medium">ЮЗАО</div>
            </div>
            <div className="absolute bottom-20 right-16 w-38 h-30 bg-yellow-100 opacity-40 rounded-xl border-2 border-yellow-200">
              <div className="p-2 text-yellow-700 text-sm font-medium">ЗАО</div>
            </div>

            {/* Метки заказов */}
            {filteredOrders.map((order, index) => (
              <div
                key={order.id}
                className={`absolute cursor-pointer transition-all hover:scale-110 ${
                  selectedOrder?.id === order.id ? 'scale-125 z-20' : 'z-10'
                } ${selectedOrders.includes(order.id) ? 'ring-2 ring-blue-500 ring-offset-2 rounded-full' : ''}`}
                style={{
                  left: `${20 + (index % 4) * 20}%`,
                  top: `${15 + Math.floor(index / 4) * 25}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                onClick={() => handleOrderClick(order)}
              >
                {/* Метка с текстом */}
                <div className="flex flex-col items-center">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {getStatusIcon(order.status)}
                  </div>
                  <div className="bg-white px-2 py-1 rounded shadow-md text-xs font-medium whitespace-nowrap mt-1 border">
                    {order.title}
                  </div>
                </div>

                {/* Детальная информация при клике */}
                {selectedOrder?.id === order.id && (
                  <div className="absolute top-16 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-xl p-4 min-w-80 z-30 border">
                    <div className="font-medium mb-3 text-lg text-blue-600">{order.title}</div>
                    <div className="space-y-2 text-sm">
                      <div>
                        <div className="font-medium text-gray-700">Адрес доставки:</div>
                        <div className="text-gray-900">{order.address}</div>
                      </div>
                      
                      <div>
                        <div className="font-medium text-gray-700">Дата доставки:</div>
                        <div className="text-gray-900">{order.deliveryDateStart} — {order.deliveryDateEnd}</div>
                      </div>
                      
                      <div>
                        <div className="font-medium text-gray-700">Получатель:</div>
                        <div className="text-gray-900">{order.customerName}</div>
                      </div>
                      
                      <div>
                        <div className="font-medium text-gray-700">Телефон получателя:</div>
                        <div className="text-blue-600 font-medium">{order.phone}</div>
                      </div>

                      {/* Стоимость доставки только для менеджера */}
                      {userRole === 'manager' && (
                        <div>
                          <div className="font-medium text-gray-700">Стоимость доставки:</div>
                          <div className="text-green-600 font-bold text-lg">+{order.deliveryCost} ₽</div>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-2 pt-2 border-t">
                        <span className="font-medium text-gray-700">Статус:</span>
                        <span className="flex items-center gap-1 px-2 py-1 rounded" style={{ backgroundColor: `${getStatusColor(order.status)}20`, color: getStatusColor(order.status) }}>
                          {getStatusIcon(order.status)}
                          {getStatusText(order.status)}
                        </span>
                      </div>
                      
                      {order.courier && (
                        <div>
                          <div className="font-medium text-gray-700">Курьер:</div>
                          <div className="text-gray-900">{order.courier}</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Легенда */}
            <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 border">
              <div className="font-medium mb-2 text-gray-800">Легенда</div>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-red-500"></div>
                  <span>Новые заказы</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                  <span>Назначенные</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-green-500"></div>
                  <span>Доставленные</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                  <span>Просроченные</span>
                </div>
              </div>
            </div>

            {/* Индикатор готовности */}
            <div className="absolute bottom-4 left-4 bg-green-100 border border-green-400 rounded-lg p-3 text-sm">
              <div className="font-medium text-green-800">✅ Готово к интеграции</div>
              <div className="text-green-700">Структура под формат Ozon API</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OzonDeliveryMap;