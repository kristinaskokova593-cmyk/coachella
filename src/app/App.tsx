import { useState } from 'react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { motion } from 'motion/react';
import {
  Sun, Leaf, Waves, Mountain, Users, Music,
  MapPin, Heart, Ticket, QrCode, Smartphone,
  Navigation, Info, AlertCircle, Utensils, Tent
} from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0015] via-[#1a0a2e] to-[#0f0520]">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1602641681033-42c10b08299c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Desert sunset"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/70 via-orange-900/50 to-black/90"></div>
        </div>

        {/* Animated background elements */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-orange-500/30 to-pink-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-green-500/30 to-teal-500/30 rounded-full blur-3xl"
        />

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="mb-8 inline-block"
          >
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-orange-500 via-pink-500 to-green-500 p-1 shadow-2xl shadow-orange-500/50">
              <div className="w-full h-full rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center">
                <Sun className="w-20 h-20 text-orange-400" />
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-8xl md:text-9xl font-black mb-6 bg-gradient-to-r from-orange-400 via-pink-400 to-green-400 bg-clip-text text-transparent"
            style={{ textShadow: '0 0 80px rgba(251, 146, 60, 0.5)' }}
          >
            COACHELLA
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="h-2 w-96 mx-auto bg-gradient-to-r from-orange-500 via-pink-500 to-green-500 rounded-full mb-8"
          />

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-5xl font-bold text-white mb-4"
          >
            ECO / NATURE REBRANDING
          </motion.p>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="text-xl text-white/80 max-w-3xl mx-auto"
          >
            Навигационная система музыкального фестиваля нового поколения
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="mt-12 inline-block px-8 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white"
          >
            2026
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="text-white/60 text-center">
            <p className="text-sm mb-2">Скролль вниз</p>
            <div className="w-1 h-12 bg-gradient-to-b from-white/60 to-transparent rounded-full mx-auto"></div>
          </div>
        </motion.div>
      </section>

      {/* New Logo Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 to-purple-900/50"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-7xl font-black text-center mb-16 bg-gradient-to-r from-orange-400 via-pink-400 to-green-400 bg-clip-text text-transparent"
          >
            НОВЫЙ ЛОГОТИП
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <motion.div
                animate={{
                  rotate: 360,
                  scale: [1, 1.05, 1]
                }}
                transition={{ rotate: { duration: 20, repeat: Infinity, ease: "linear" }, scale: { duration: 3, repeat: Infinity } }}
                className="w-full aspect-square max-w-lg mx-auto rounded-full bg-gradient-to-br from-orange-500 via-pink-500 to-green-500 p-2 shadow-2xl shadow-orange-500/50"
              >
                <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-900 to-black flex items-center justify-center border-4 border-white/20">
                  <svg viewBox="0 0 200 200" className="w-4/5 h-4/5">
                    {/* Sun circle */}
                    <motion.circle
                      animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                      transition={{ duration: 8, repeat: Infinity }}
                      cx="100"
                      cy="100"
                      r="50"
                      fill="none"
                      stroke="url(#sunGradient)"
                      strokeWidth="3"
                    />

                    {/* Wave lines */}
                    <motion.path
                      animate={{
                        d: [
                          "M 30 90 Q 50 80, 70 90 T 110 90 T 150 90 T 170 90",
                          "M 30 90 Q 50 100, 70 90 T 110 90 T 150 90 T 170 90",
                          "M 30 90 Q 50 80, 70 90 T 110 90 T 150 90 T 170 90"
                        ]
                      }}
                      transition={{ duration: 4, repeat: Infinity }}
                      fill="none"
                      stroke="#5B7C5D"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <motion.path
                      animate={{
                        d: [
                          "M 30 110 Q 50 100, 70 110 T 110 110 T 150 110 T 170 110",
                          "M 30 110 Q 50 120, 70 110 T 110 110 T 150 110 T 170 110",
                          "M 30 110 Q 50 100, 70 110 T 110 110 T 150 110 T 170 110"
                        ]
                      }}
                      transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                      fill="none"
                      stroke="#D8C3A5"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    {/* Coachella text */}
                    <text
                      x="100"
                      y="160"
                      textAnchor="middle"
                      fill="#D97B47"
                      fontSize="20"
                      fontWeight="bold"
                    >
                      COACHELLA
                    </text>

                    <defs>
                      <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#D97B47" />
                        <stop offset="100%" stopColor="#F59E0B" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </motion.div>

              {/* Floating elements around logo */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 1, 0.3]
                  }}
                  transition={{
                    duration: 2 + i * 0.3,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                  className="absolute w-3 h-3 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                  }}
                />
              ))}
            </motion.div>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/20"
              >
                <h3 className="text-3xl font-bold text-orange-400 mb-4">Символика</h3>
                <ul className="space-y-3 text-white/90">
                  <li className="flex items-start gap-3">
                    <Sun className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                    <span><strong>Круг</strong> — солнце пустыни и единство фестивального комьюнити</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Waves className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <span><strong>Волны</strong> — песчаные дюны и движение музыки</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Leaf className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                    <span><strong>Органика</strong> — связь с природой и экологичность</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/20"
              >
                <h3 className="text-3xl font-bold text-pink-400 mb-4">Преимущества</h3>
                <ul className="space-y-2 text-white/90">
                  <li>✨ Мгновенная узнаваемость</li>
                  <li>✨ Работает в любом масштабе</li>
                  <li>✨ Легко анимируется</li>
                  <li>✨ Отражает эко-философию</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Color Palette Section */}
      <section className="relative py-32 px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/50 to-black/90"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-7xl font-black text-center mb-8 bg-gradient-to-r from-orange-400 via-pink-400 to-green-400 bg-clip-text text-transparent"
          >
            ЦВЕТОВАЯ ПАЛИТРА
          </motion.h2>

          <p className="text-center text-white/80 text-xl mb-16">Вдохновлённая пустыней Калифорния</p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-12">
            {[
              { name: 'Sand Beige', hex: '#D8C3A5', desc: 'Песок и тепло', emoji: '🏜️' },
              { name: 'Desert Green', hex: '#5B7C5D', desc: 'Растения пустыни', emoji: '🌵' },
              { name: 'Sunset Orange', hex: '#D97B47', desc: 'Закат и энергия', emoji: '🌅' },
              { name: 'Warm Brown', hex: '#7A5C43', desc: 'Земля', emoji: '🪨' },
              { name: 'Light Cream', hex: '#F5EFE4', desc: 'Свет и воздух', emoji: '☁️' }
            ].map((color, index) => (
              <motion.div
                key={color.hex}
                initial={{ opacity: 0, y: 50, rotateX: 90 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -10 }}
                className="group cursor-pointer"
              >
                <motion.div
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.5 }}
                  className="relative rounded-3xl overflow-hidden shadow-2xl mb-4 h-64"
                  style={{
                    backgroundColor: color.hex,
                    boxShadow: `0 20px 60px ${color.hex}60`
                  }}
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent"
                  />

                  <div className="absolute inset-0 flex items-center justify-center text-6xl">
                    {color.emoji}
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center"
                  >
                    <span className="text-white text-3xl font-black">{color.hex}</span>
                  </motion.div>
                </motion.div>

                <h3 className="text-xl font-bold text-white text-center mb-1">{color.name}</h3>
                <p className="text-white/60 text-center text-sm">{color.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Color bar */}
          <div className="flex h-6 rounded-full overflow-hidden shadow-2xl">
            <motion.div initial={{ width: 0 }} whileInView={{ width: '20%' }} viewport={{ once: true }} transition={{ delay: 0.5 }} className="bg-[#D8C3A5]" />
            <motion.div initial={{ width: 0 }} whileInView={{ width: '20%' }} viewport={{ once: true }} transition={{ delay: 0.6 }} className="bg-[#5B7C5D]" />
            <motion.div initial={{ width: 0 }} whileInView={{ width: '20%' }} viewport={{ once: true }} transition={{ delay: 0.7 }} className="bg-[#D97B47]" />
            <motion.div initial={{ width: 0 }} whileInView={{ width: '20%' }} viewport={{ once: true }} transition={{ delay: 0.8 }} className="bg-[#7A5C43]" />
            <motion.div initial={{ width: 0 }} whileInView={{ width: '20%' }} viewport={{ once: true }} transition={{ delay: 0.9 }} className="bg-[#F5EFE4]" />
          </div>
        </div>
      </section>

      {/* Navigation System Section */}
      <section className="relative py-32 px-6">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1605286232233-e448650f5914?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Festival"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/95 to-purple-900/90"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-7xl font-black text-center mb-16 bg-gradient-to-r from-orange-400 via-pink-400 to-green-400 bg-clip-text text-transparent"
          >
            НАВИГАЦИОННАЯ СИСТЕМА
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: MapPin, title: 'Указатели сцен', color: 'from-orange-500 to-pink-500', items: ['Main Stage', 'Outdoor Theatre', 'Mojave Tent', 'Sahara Tent'] },
              { icon: Utensils, title: 'Food & Services', color: 'from-green-500 to-teal-500', items: ['Food Court', 'Water Stations', 'Зарядка устройств', 'Туалеты'] },
              { icon: AlertCircle, title: 'Безопасность', color: 'from-red-500 to-orange-500', items: ['Медпункты', 'Emergency Exits', 'Инфопункты', 'Lost & Found'] }
            ].map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/20 relative overflow-hidden"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.2, 0.4, 0.2]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className={`absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br ${category.color} rounded-full blur-3xl`}
                />

                <div className="relative z-10">
                  <div className={`inline-block p-4 rounded-2xl bg-gradient-to-br ${category.color} mb-6`}>
                    <category.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{category.title}</h3>
                  <ul className="space-y-2">
                    {category.items.map((item, idx) => (
                      <li key={idx} className="text-white/80 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-400 to-pink-400"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Sign Examples */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#D97B47] to-[#7A5C43] rounded-3xl p-12 shadow-2xl relative overflow-hidden"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
              />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <Music className="w-16 h-16 text-white" />
                  <div>
                    <h3 className="text-4xl font-black text-white">MAIN STAGE</h3>
                    <p className="text-white/80">500m →</p>
                  </div>
                </div>
                <p className="text-white/60 text-sm">Навигационный знак направления</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#5B7C5D] to-[#2d4a3e] rounded-3xl p-12 shadow-2xl relative overflow-hidden"
            >
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
              />
              <div className="relative z-10">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-3">
                      <Utensils className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-white font-bold">FOOD</p>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-3">
                      <Tent className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-white font-bold">CAMPING</p>
                  </div>
                </div>
                <p className="text-white/60 text-sm mt-6">Пиктограммы для зон</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tickets & Wristbands Section */}
      <section className="relative py-32 px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/90 to-black"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-7xl font-black text-center mb-16 bg-gradient-to-r from-orange-400 via-pink-400 to-green-400 bg-clip-text text-transparent"
          >
            БИЛЕТЫ & БРАСЛЕТЫ
          </motion.h2>

          {/* Tickets */}
          <div className="mb-20">
            <h3 className="text-4xl font-bold text-white text-center mb-12">Билеты</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { type: 'GENERAL', price: '$499', color: 'from-[#D8C3A5] to-[#C4AF8F]', features: ['3-Day Pass', 'All Stages', 'Basic Access'] },
                { type: 'VIP', price: '$999', color: 'from-[#D97B47] to-[#C25A2F]', features: ['3-Day Pass', 'VIP Areas', 'Premium Food'] },
                { type: 'ARTIST', price: 'Invite', color: 'from-[#5B7C5D] to-[#3d5440]', features: ['Full Access', 'Backstage', 'Green Room'] }
              ].map((ticket, index) => (
                <motion.div
                  key={ticket.type}
                  initial={{ opacity: 0, rotateY: -90 }}
                  whileInView={{ opacity: 1, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ scale: 1.05, rotateY: 10 }}
                  className={`relative bg-gradient-to-br ${ticket.color} rounded-3xl p-8 shadow-2xl overflow-hidden`}
                >
                  <motion.div
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
                    }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)',
                      backgroundSize: '20px 20px'
                    }}
                  />

                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <p className="text-black/60 text-sm mb-1">COACHELLA 2026</p>
                        <h4 className="text-3xl font-black text-white">{ticket.type}</h4>
                      </div>
                      <Ticket className="w-12 h-12 text-white/80" />
                    </div>

                    <div className="mb-8">
                      <p className="text-5xl font-black text-white mb-2">{ticket.price}</p>
                      <div className="h-1 w-24 bg-white/50 rounded-full"></div>
                    </div>

                    <ul className="space-y-2 mb-8">
                      {ticket.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-white">
                          <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-between">
                      <QrCode className="w-16 h-16 text-white" />
                      <div className="text-right">
                        <p className="text-white/80 text-xs">SCAN TO ENTER</p>
                        <p className="text-white font-mono text-sm">#{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Wristbands */}
          <div>
            <h3 className="text-4xl font-bold text-white text-center mb-12">RFID Браслеты</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { type: 'General', color: '#5B7C5D', icon: Users },
                { type: 'VIP', color: '#D97B47', icon: Heart },
                { type: 'Staff', color: '#D8C3A5', icon: Info },
                { type: 'Artist', color: '#7A5C43', icon: Music }
              ].map((band, index) => (
                <motion.div
                  key={band.type}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring" }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="text-center"
                >
                  <motion.div
                    animate={{
                      rotateY: [0, 180, 360]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="w-full aspect-[3/1] rounded-full mb-4 shadow-2xl relative overflow-hidden"
                    style={{
                      backgroundColor: band.color,
                      boxShadow: `0 10px 40px ${band.color}80`
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <band.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
                      <Smartphone className="w-6 h-6 text-white" />
                    </div>
                  </motion.div>
                  <h4 className="text-xl font-bold text-white mb-1">{band.type}</h4>
                  <p className="text-white/60 text-sm">RFID Enabled</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="relative py-32 px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-black to-purple-900/50"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-7xl font-black text-center mb-16 bg-gradient-to-r from-orange-400 via-pink-400 to-green-400 bg-clip-text text-transparent"
          >
            ВДОХНОВЕНИЕ
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              'https://images.unsplash.com/photo-1602641681033-42c10b08299c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
              'https://images.unsplash.com/photo-1651312166126-151f9f6810cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
              'https://images.unsplash.com/photo-1605286232233-e448650f5914?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
              'https://images.unsplash.com/photo-1600738535544-d049c0f3ba4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
            ].map((src, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative rounded-3xl overflow-hidden shadow-2xl group cursor-pointer"
              >
                <ImageWithFallback
                  src={src}
                  alt={`Inspiration ${index + 1}`}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-purple-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute bottom-0 left-0 right-0 p-8 text-white"
                >
                  <p className="text-2xl font-bold">
                    {['Пустыня Коачелла', 'Растения пустыни', 'Фестивальная атмосфера', 'Песчаные дюны'][index]}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Section */}
      <section className="relative py-32 px-6">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1712419676658-95fbb0ffd429?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Desert"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-purple-900/80 to-black/50"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 1 }}
            className="mb-12 inline-block"
          >
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-orange-500 via-pink-500 to-green-500 p-1 shadow-2xl shadow-orange-500/50">
              <div className="w-full h-full rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center">
                <Heart className="w-16 h-16 text-orange-400 fill-orange-400" />
              </div>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-black mb-8 bg-gradient-to-r from-orange-400 via-pink-400 to-green-400 bg-clip-text text-transparent"
          >
            РЕЗУЛЬТАТ
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-3xl text-white mb-12 max-w-3xl mx-auto"
          >
            Создана единая экологичная навигационная система, которая улучшает ориентирование и усиливает визуальный образ фестиваля
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            {[
              { icon: Leaf, text: 'Эко-friendly дизайн' },
              { icon: Navigation, text: 'Интуитивная навигация' },
              { icon: Users, text: 'Улучшенный UX' }
            ].map((item, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <item.icon className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                <p className="text-white font-bold">{item.text}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-white/60"
          >
            <p className="text-xl mb-4">COACHELLA ECO / NATURE REBRANDING</p>
            <p className="text-lg">2026</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
