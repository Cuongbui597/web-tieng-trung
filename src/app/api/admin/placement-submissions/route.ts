import { NextRequest, NextResponse } from 'next/server';
import {
    getPlacementSubmissions,
    updatePlacementSubmissionStatus,
    deletePlacementSubmission,
} from '@/lib/placementSubmissions';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const submissions = await getPlacementSubmissions();
        return NextResponse.json({
            ok: true,
            submissions,
            total: submissions.length,
        });
    } catch (error) {
        console.error('GET /api/admin/placement-submissions error:', error);
        return NextResponse.json(
            { ok: false, error: 'Không thể tải danh sách bài thi' },
            { status: 500 }
        );
    }
}

export async function PATCH(request: NextRequest) {
    try {
        const body = await request.json();
        const { id, status } = body;

        if (!id || !status || !['new', 'contacted', 'enrolled'].includes(status)) {
            return NextResponse.json(
                { ok: false, error: 'Dữ liệu cập nhật không hợp lệ' },
                { status: 400 }
            );
        }

        const success = await updatePlacementSubmissionStatus(id, status);
        if (!success) {
            return NextResponse.json(
                { ok: false, error: 'Không tìm thấy bài thi cần cập nhật' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            ok: true,
            message: 'Cập nhật trạng thái thành công',
        });
    } catch (error) {
        console.error('PATCH /api/admin/placement-submissions error:', error);
        return NextResponse.json(
            { ok: false, error: 'Có lỗi xảy ra khi cập nhật trạng thái' },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json(
                { ok: false, error: 'Thiếu ID bài thi cần xóa' },
                { status: 400 }
            );
        }

        const success = await deletePlacementSubmission(id);
        if (!success) {
            return NextResponse.json(
                { ok: false, error: 'Không tìm thấy bài thi cần xóa' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            ok: true,
            message: 'Đã xóa bài thi thành công',
        });
    } catch (error) {
        console.error('DELETE /api/admin/placement-submissions error:', error);
        return NextResponse.json(
            { ok: false, error: 'Có lỗi xảy ra khi xóa bài thi' },
            { status: 500 }
        );
    }
}
