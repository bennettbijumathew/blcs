"use client";
import { useState } from "react";
import Image from "next/image";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import file from "../../../../public/file.svg";
import ChartDataLabels, { Context } from "chartjs-plugin-datalabels";
ChartJS.register(ChartDataLabels);

interface LabelContext extends Context {
    parsed: {
        x: number, 
        y: number
    }
}

// Define header color constant at the top level
const HEADER_COLOR = "#065f46"; // emerald-900 to match header

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

interface Assessment {
    name: string;
    grade: number;
    status: boolean;
}

interface SubjectData {
    name: string;
    grades: { term: number; grade: number }[];
    teacher: string;
    assessments: Assessment[];
}

const AcademicProgress: React.FC = () => {
    const [subjects] = useState<SubjectData[]>([
        {
            name: "English",
            grades: [
                { term: 1, grade: 71 },
                { term: 2, grade: 62 },
                { term: 3, grade: 90 },
                { term: 4, grade: 83 },
            ],
            teacher: "Ms Stacy Rutherford",
            assessments: [
                { name: "Comparative Essay", grade: 75, status: true },
                { name: "Assignment 1: Research Report", grade: 85, status: true },
                { name: "Assignment 2: Article Analysis", grade: 100, status: true },
            ],
        },
        {
            name: "Mathematics",
            grades: [
                { term: 1, grade: 80 },
                { term: 2, grade: 85 },
                { term: 3, grade: 92 },
                { term: 4, grade: 88 },
            ],
            teacher: "Mr John Smith",
            assessments: [
                { name: "Algebra Test", grade: 88, status: true },
                { name: "Geometry Project", grade: 92, status: true },
                { name: "Final Exam", grade: 90, status: true },
            ],
        },
    ]);

    const [selectedSubject, setSelectedSubject] = useState<SubjectData | null>(subjects[0]);

    const handleSubjectChange = (subjectName: string) => {
        const selected = subjects.find((s) => s.name === subjectName);
        if (selected) {
            setSelectedSubject(selected);
        }
    };

   // --- chartData ---
const chartData = {
    labels: ["Term 1", "Term 2", "Term 3", "Term 4"],
    datasets: [
        {
            label: `${selectedSubject?.name} - Average Grade`,
            data: selectedSubject?.grades.map((g) => g.grade) || [],
            fill: true,
            backgroundColor: (ctx: any) => {
                const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 250);
                gradient.addColorStop(0, "rgba(5, 150, 105, 0.3)"); // emerald-600
                gradient.addColorStop(1, "rgba(5, 150, 105, 0.05)");
                return gradient;
            },
            borderColor: "#059669", // emerald-600
            borderWidth: 4,
            tension: 0.4,
            pointBackgroundColor: "#ffffff",
            pointBorderColor: "#059669",
            pointBorderWidth: 4,
            pointRadius: 7,
            pointHoverRadius: 9,
        },
    ],
};

// --- chartOptions ---
const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
        duration: 1200,
        easing: "easeOutQuart",
    },
    plugins: {
        legend: {
            display: false,
        },
        tooltip: {
            enabled: true,
            backgroundColor: "#064e3b", // emerald-900
            titleColor: "#ffffff",
            bodyColor: "#e0f2f1",
            borderColor: "#34d399", // emerald-400
            borderWidth: 1,
            padding: 12,
            callbacks: {
                title: function (context: Context[]) {
                    return `${selectedSubject?.name} — Term ${context[0].dataIndex + 1}`;
                },
                label: function (context: LabelContext) {
                    console.log(context)
                    return `Grade: ${context.parsed.y}%`;
                },
            },
        },
        datalabels: {
            anchor: "end",
            align: "top",
            color: "#10b981", // emerald-500
            font: {
                weight: "bold",
                size: 13,
            },
            formatter: (value: number) => `${value}%`,
        },
    },
    layout: {
        padding: { top: 10, left: 10, right: 10, bottom: 10 },
    },
    scales: {
        y: {
            beginAtZero: true,
            max: 100,
            ticks: {
                stepSize: 20,
                color: "#a7f3d0", // emerald-200
                font: { size: 12, weight: "bold" },
            },
            grid: {
                color: "rgba(16,185,129,0.1)", // subtle grid lines
                drawBorder: false,
            },
        },
        x: {
            ticks: {
                color: "#a7f3d0",
                font: { size: 12, weight: "bold" },
                padding: 10,
            },
            grid: { display: false },
            offset: true,
        },
    },
};

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Header />
            <div className="flex flex-1 overflow-hidden lg:pl-4 pt-4">
                {/* Sidebar */}
                <aside className="hidden lg:flex lg:flex-col lg:self-start bg-white w-64 rounded-lg shadow border-r border-gray-200 lg:pt-5">
                    <div className="p-4 flex flex-col items-center">
                        <Image
                            src={file}
                            alt="Child Avatar"
                            width={80}
                            height={80}
                            className="rounded-full"
                        />
                        <h2 className="mt-2 text-lg font-semibold">Cameron Wolley</h2>
                        <p className="text-sm text-gray-600">Year 4 | Age 9</p>
                        <p className="text-sm text-gray-600">Intermediate Level</p>
                    </div>
                    <nav className="mt-6">
                        <a href="/guardian/childrens" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">Dashboard</a>
                        <a href="#" className="block px-4 py-2 bg-emerald-100 text-emerald-900">Academic Progress</a>
                        <a href="/children#assignments" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">Assignments</a>
                        <a href="/children#attendance" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">Attendance</a>
                        <a href="/children#behavior" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">Behaviour</a>
                        <a href="/children#communication" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">Teacher Communication</a>
                        <a href="/children#resources" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">Learning Resources</a>
                        <a href="/children#cultural" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">Cultural Activities</a>
                        <a href="/financial" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">Financial</a>
                        <a href="/children#settings" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">Settings</a>
                        <a href="/children#change-child" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">Change Child View</a>
                        <a href="/guardian/feedback" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Feedback</a>

                    </nav>
                </aside>

                {/* Main Content */}
                <div className="flex-1 overflow-hidden">
                    <main className="overflow-y-auto px-4 py-6 lg:px-8">
                        <div className="w-full lg:max-w-7xl lg:mx-auto">
                            <h1 className="text-2xl font-bold text-gray-800 mb-6">Academic Progress</h1>

                            {/* Subject Selector */}
                            <div className="mb-8">
                                <select
                                    value={selectedSubject?.name || ""}
                                    onChange={(e) => handleSubjectChange(e.target.value)}
                                    className="w-full p-3 rounded-lg focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900 font-bold"
                                    style={{
                                        backgroundColor: HEADER_COLOR,
                                        color: "#fff",
                                        border: `1px solid ${HEADER_COLOR}`,
                                    }}
                                >
                                    {subjects.map((subject) => (
                                        <option
                                            key={subject.name}
                                            value={subject.name}
                                            className="bg-white text-emerald-900 font-medium"
                                        >
                                            {subject.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Grades Chart */}
                            <div className="p-6 rounded-lg shadow mb-8" style={{ backgroundColor: HEADER_COLOR }}>
                                <h2 className="text-lg font-semibold text-white mb-4">Average Grade</h2>
                                <div className="h-64">
                                    <Line data={chartData} options={chartOptions} />
                                </div>
                            </div>

                            {/* Assessments List */}
                            <div className="bg-white p-6 rounded-lg shadow">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-lg font-semibold text-emerald-900">Previous Assessments</h2>
                                    <div>
                                        <span className="text-gray-600 mr-2">Teacher:</span>
                                        <span className="font-medium text-emerald-900">{selectedSubject?.teacher}</span>
                                    </div>
                                </div>

                                <ul className="space-y-4">
                                    {selectedSubject?.assessments.map((assessment) => (
                                        <li key={assessment.name} className="border-b border-gray-100 pb-4 last:border-0">
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center">
                                                    <span className="font-medium text-gray-800">
                                                        {assessment.name}
                                                    </span>
                                                </div>
                                                <div className="flex items-center">
                                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${assessment.grade >= 90
                                                        ? "bg-green-100 text-green-800"
                                                        : assessment.grade >= 70
                                                            ? "bg-yellow-100 text-yellow-800"
                                                            : "bg-red-100 text-red-800"
                                                        }`}>
                                                        {assessment.grade}%
                                                    </span>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AcademicProgress;
