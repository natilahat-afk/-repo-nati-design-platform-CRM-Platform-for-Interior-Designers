import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-black">
      <nav className="flex justify-between items-center p-6 bg-black/50">
        <h1 className="text-white text-2xl font-bold">Nati Design Platform</h1>
        <Link to="/login" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg">
          התחברות
        </Link>
      </nav>

      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-100px)]">
        <div className="text-center text-white">
          <h2 className="text-5xl font-bold mb-6">CRM עבור מעצבות פנים</h2>
          <p className="text-xl mb-8 max-w-2xl">
            ניהול פרויקטים, עקוב שעות, קבל הצעות מחיר בדקה, ועקוב אחרי עמלות מספקים
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/login"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold"
            >
              התחלה חינם
            </Link>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-black">
              קראו עוד
            </button>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
          {[
            { icon: '📊', title: 'לוח מחוונים', desc: 'ראו את הפרויקטים הרווחיים' },
            { icon: '⏱️', title: 'עקוב שעות', desc: 'דעו בדיוק כמה זמן כל עבודה' },
            { icon: '📷', title: 'תמונות מהשטח', desc: 'התעדו את ההתקדמות עם תמונות' },
          ].map((feature, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur p-6 rounded-lg text-white">
              <p className="text-4xl mb-3">{feature.icon}</p>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-200">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
