// Made-up data. Dates count back from today so the demo never looks old.
const daysAgo = (days) =>
    new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString()
const file = (name) =>
    `${import.meta.env.BASE_URL}demo-file.html#/${encodeURIComponent(name)}`

const seed = () => ({
    users: [
        {
            _id: 'u1',
            email: 'admin@example.com',
            password: 'demo123',
            fullname: 'เจ้าหน้าที่ เดโม',
            role: 'Admin',
        },
        {
            _id: 'u2',
            email: 'student@example.com',
            password: 'demo123',
            fullname: 'นักศึกษา เดโม',
            role: 'Student',
        },
        {
            _id: 'u3',
            email: 'student2@example.com',
            password: 'demo123',
            fullname: 'มานะ ตัวอย่าง',
            role: 'Student',
        },
    ],
    posts: [
        {
            _id: 'p1',
            title: 'เปิดรับสมัครทุนการศึกษา',
            desc: 'ส่งใบสมัครพร้อมเอกสารได้ที่หน้า Form ภายในสิ้นเดือนนี้',
            topic: 'scholarship',
            images: [],
            post_by: 'u1',
            timestamp: daysAgo(2),
        },
        {
            _id: 'p2',
            title: 'กิจกรรมค่ายเขียนโปรแกรม',
            desc: 'ค่ายสองวันสำหรับคนที่เพิ่งเริ่มเขียนโปรแกรม ไม่ต้องมีพื้นฐาน',
            topic: 'activity',
            images: [],
            post_by: 'u1',
            timestamp: daysAgo(5),
        },
        {
            _id: 'p3',
            title: 'กำหนดการเพิ่มและถอนรายวิชา',
            desc: 'ยื่นคำร้องได้ในสองสัปดาห์แรกของภาคเรียน',
            topic: 'announcement',
            images: [],
            post_by: 'u1',
            timestamp: daysAgo(12),
        },
    ],
    forms: [
        ['f1', 'คำร้องขอเพิ่มหรือถอนรายวิชา', 'กรอกรหัสวิชาและให้อาจารย์ที่ปรึกษาลงชื่อ', 'add-drop.pdf', 30],
        ['f2', 'ใบลาป่วย', 'แนบใบรับรองแพทย์ถ้าลาเกินสามวัน', 'sick-leave.pdf', 28],
        ['f3', 'ขอหนังสือรับรองการเป็นนักศึกษา', 'ระบุจำนวนฉบับและภาษาที่ต้องการ', 'certificate.pdf', 25],
        ['f4', 'ขอใช้ห้องเรียนนอกเวลา', 'ส่งล่วงหน้าอย่างน้อยสามวัน', 'room-request.pdf', 20],
        ['f5', 'ใบสมัครทุนการศึกษา', 'แนบสำเนาผลการเรียนล่าสุด', 'scholarship.pdf', 2],
    ].map(([_id, title, desc, name, days]) => ({
        _id,
        title,
        desc,
        file: [file(name)],
        status: 'Active',
        post_by: 'u1',
        timestamp: daysAgo(days),
    })),
    submissions: [
        ['s1', 'f1', 'u2', 'Approved', '', 'add-drop-signed.pdf', 14],
        ['s2', 'f2', 'u2', 'In_progress', '', 'sick-leave-signed.pdf', 6],
        ['s3', 'f3', 'u2', 'Waiting', '', 'certificate-signed.pdf', 1],
        ['s4', 'f4', 'u2', 'Reject', 'ยังไม่ได้ระบุเวลาที่ขอใช้ห้อง', 'room-request-signed.pdf', 4],
        ['s5', 'f1', 'u3', 'Waiting', '', 'mana-add-drop.pdf', 3],
        ['s6', 'f5', 'u3', 'Waiting', '', 'mana-scholarship.pdf', 1],
    ].map(([_id, form_id, submitted_by, status, note, name, days]) => ({
        _id,
        form_id,
        submitted_by,
        status,
        note,
        file: [file(name)],
        timestamp: daysAgo(days),
    })),
})

export default seed
