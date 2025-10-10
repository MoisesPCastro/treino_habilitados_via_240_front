import type { JSX } from 'react'

type CardProps = {
    title: string
    value: number
    color: 'blue' | 'green' | 'red'
}

export function Card({ title, value, color }: CardProps): JSX.Element {
    const colorMap = {
        blue: 'text-blue-600',
        green: 'text-green-600',
        red: 'text-red-600',
    }

    const iconMap = {
        blue: '👤',
        green: '✅',
        red: '💸',
    }

    return (

        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between h-40 transition hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-gray-500 text-sm font-medium uppercase tracking-wider">{title}</h2>
                <span className="text-2xl text-gray-400">{iconMap[color]}</span>
            </div>

            <div className="flex items-end justify-between">
                <div
                    className={`text-5xl font-extrabold ${colorMap[color]}`}
                >
                    {value}
                </div>
                <span className="text-sm text-gray-400">
                </span>
            </div>
        </div>
    )
}