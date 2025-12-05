module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/utils.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateScore",
    ()=>calculateScore,
    "cn",
    ()=>cn,
    "getCategoryColor",
    ()=>getCategoryColor,
    "getCategoryRecommendations",
    ()=>getCategoryRecommendations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-route] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
function getCategoryColor(category) {
    const colorMap = {
        "HIGH CONCERN": {
            color: "text-red-600",
            bgColor: "bg-red-50",
            icon: "AlertCircle"
        },
        "MODERATE CONCERN": {
            color: "text-yellow-600",
            bgColor: "bg-yellow-50",
            icon: "AlertTriangle"
        },
        "MILD CONCERN": {
            color: "text-blue-600",
            bgColor: "bg-blue-50",
            icon: "Info"
        },
        GOOD: {
            color: "text-green-600",
            bgColor: "bg-green-50",
            icon: "CheckCircle"
        }
    };
    const config = colorMap[category] || colorMap["MILD CONCERN"];
    return {
        color: config.color,
        bgColor: config.bgColor,
        icon: config.icon
    };
}
function getCategoryRecommendations(category) {
    const recommendations = {
        "HIGH CONCERN": [
            "Schedule an urgent appointment with campus counselor",
            "Practice daily 5-10 minute meditation or breathing exercises",
            "Establish a consistent sleep schedule (8 hours per night)",
            "Reach out to trusted friends or family for support",
            "Consider joining a mental health support group",
            "Limit caffeine and engage in 20 minutes of daily exercise"
        ],
        "MODERATE CONCERN": [
            "Book a counseling session within the next week",
            "Implement a daily gratitude practice",
            "Establish boundaries with stressful commitments",
            "Try journaling 10 minutes daily to process emotions",
            "Engage in moderate exercise 3-4 times per week",
            "Practice progressive muscle relaxation for 10 minutes daily"
        ],
        "MILD CONCERN": [
            "Continue regular self-care routines",
            "Maintain consistent sleep and exercise schedules",
            "Practice mindfulness for 5 minutes daily",
            "Stay connected with your support network",
            "Consider quarterly check-ins with a counselor",
            "Pursue activities that bring you joy"
        ],
        GOOD: [
            "Maintain your current wellness habits",
            "Share your strategies with friends who might need support",
            "Continue regular exercise and sleep routines",
            "Practice gratitude and mindfulness regularly",
            "Schedule preventive counseling check-ups",
            "Encourage others to prioritize their mental health"
        ]
    };
    return recommendations[category] || recommendations["MILD CONCERN"];
}
function calculateScore(answers) {
    const sum = answers.reduce((a, b)=>a + b, 0);
    let category = "GOOD";
    if (sum <= 19) category = "HIGH CONCERN";
    else if (sum <= 29) category = "MODERATE CONCERN";
    else if (sum <= 39) category = "MILD CONCERN";
    return {
        score: sum,
        category
    };
}
}),
"[project]/app/api/assessment/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-route] (ecmascript)");
;
;
async function POST(request) {
    try {
        const body = await request.json();
        const { userId, answers, timestamp } = body;
        if (!answers || answers.length !== 10) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Invalid assessment data"
            }, {
                status: 400
            });
        }
        // Calculate score
        const { score, category } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateScore"])(answers);
        // Mock: Save to database (in production, use actual DB)
        const assessment = {
            id: Math.random().toString(36).substr(2, 9),
            userId,
            score,
            category,
            answers,
            timestamp,
            createdAt: new Date().toISOString()
        };
        // Return response
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            assessment,
            score,
            category,
            message: "Assessment submitted successfully"
        });
    } catch (error) {
        console.error("Assessment error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Assessment submission failed"
        }, {
            status: 500
        });
    }
}
async function GET(request) {
    const userId = request.nextUrl.searchParams.get("userId");
    if (!userId) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "User ID required"
        }, {
            status: 400
        });
    }
    // Mock: Fetch from database
    const mockAssessments = [
        {
            id: "1",
            userId,
            score: 42,
            category: "MILD CONCERN",
            timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
            answers: [
                1,
                5,
                4,
                4,
                2,
                4,
                2,
                4,
                2,
                5
            ]
        }
    ];
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        success: true,
        assessments: mockAssessments
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__49e1a9d6._.js.map