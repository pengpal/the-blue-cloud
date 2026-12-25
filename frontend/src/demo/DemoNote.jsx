import { useLocation } from 'react-router-dom'

const DemoNote = () => {
    const { pathname } = useLocation()

    return (
        <div className="fixed right-3 bottom-3 z-50 rounded-md bg-gray-800 px-4 py-2 text-sm text-white">
            ข้อมูลในหน้านี้เป็นข้อมูลสมมติ ปิดแท็บแล้วข้อมูลที่กรอกจะหายไป
            {pathname === '/login' && (
                <div className="pt-1">
                    นักศึกษา: <b>student@example.com</b>
                    <br />
                    แอดมิน: <b>admin@example.com</b>
                    <br />
                    รหัสผ่านทั้งสองบัญชี: <b>demo123</b>
                </div>
            )}
        </div>
    )
}

export default DemoNote
