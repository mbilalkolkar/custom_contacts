"use client";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface CustomDatePickerProps {
    selected: Date | null;
    onChange: (date: Date | null) => void;
    placeholderText?: string;
}

export default function CustomDatePicker({ selected, onChange, placeholderText }: CustomDatePickerProps) {
    return (
        <div className="w-full relative">
            <DatePicker
                selected={selected}
                onChange={onChange}
                placeholderText={placeholderText}
                className="glass-input w-full cursor-pointer"
                wrapperClassName="w-full"
                dateFormat="MMMM d, yyyy"
                showPopperArrow={false}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            </div>
        </div>
    );
}
