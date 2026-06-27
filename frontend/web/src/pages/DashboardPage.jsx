import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

export default function DashboardPage({ isLoggedIn }) {
  const navigate = useNavigate()

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login')
    }
  }, [isLoggedIn, navigate])

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-purple-600">לוח בקרה</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
          >
            התנתקות
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'פרויקטים פעילים', value: '12', color: 'purple' },
            { label: 'לקוחות', value: '28', color: 'blue' },
            { label: 'שעות עבודה היום', value: '4.5', color: 'green' },
            { label: 'הכנסות החודש', value: '₪45,000', color: 'yellow' },
          ].map((card, idx) => (
            <div key={idx} className={`bg-white rounded-lg p-6 shadow`}>
              <p className="text-gray-600 text-sm mb-2">{card.label}</p>
              <p className={`text-3xl font-bold text-${card.color}-600`}>{card.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white rounded-lg p-6 shadow">
          <h2 className="text-xl font-bold mb-4">הפרויקטים שלך</h2>
          <p className="text-gray-600">טוען נתונים...</p>
          {/* TODO: Load projects from Supabase */}
        </div>
      </main>
    </div>
  )
}
