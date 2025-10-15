import type { JSX } from 'react'
import { FaUser, FaCheckCircle, FaMoneyBillWave } from 'react-icons/fa';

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

    const borderClass = {
        blue: 'border-l-4 border-blue-600',
        green: 'border-l-4 border-green-600',
        red: 'border-l-4 border-red-600',
    };

    const IconComponent = {
        blue: FaUser,
        green: FaCheckCircle,
        red: FaMoneyBillWave,
    }[color];

    return (
        <div
            className={`
                bg-white 
                rounded-xl 
                shadow-xl 
                p-6 
                flex flex-col 
                justify-between 
                h-40 
                cursor-pointer 
                transition duration-300 ease-in-out 
                ${borderClass[color]} 
                hover:shadow-2xl hover:scale-[1.015]
            `}
        >
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-gray-500 text-sm font-semibold uppercase tracking-widest">{title}</h2>

                <IconComponent className={`w-6 h-6 ${colorMap[color]} opacity-70`} />
            </div>

            <div className="flex items-end justify-between">
                <div
                    className={`text-5xl font-extrabold ${colorMap[color]}`}
                >
                    {value}
                </div>
                <span className="text-sm text-gray-400">
                    →
                </span>
            </div>
        </div>
    )
}