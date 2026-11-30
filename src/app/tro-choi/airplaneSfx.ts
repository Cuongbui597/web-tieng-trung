// Bộ hiệu ứng âm thanh chuyên biệt cho màn chơi "Cứu Máy Bay Rơi"
// Sử dụng Web Audio API thuần, hoạt động offline 100%, không lo nghẽn mạng hay lỗi file MP3

class AirplaneSoundEffects {
    ctx: AudioContext | null = null;
    enabled: boolean = true;

    init() {
        if (!this.ctx && typeof window !== 'undefined') {
            const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
            if (AudioCtx) {
                this.ctx = new AudioCtx();
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
    }

    // Còi hú báo động kích hoạt cơ chế ẩn (Emergency Alarm Siren)
    playEmergencySiren() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.type = 'sawtooth';
            gain.gain.setValueAtTime(0.01, now);
            gain.gain.linearRampToValueAtTime(0.2, now + 0.1);
            gain.gain.linearRampToValueAtTime(0.2, now + 0.9);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

            // Tần số dao động kiểu còi cứu hộ
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.linearRampToValueAtTime(880, now + 0.3);
            osc.frequency.linearRampToValueAtTime(440, now + 0.6);
            osc.frequency.linearRampToValueAtTime(880, now + 0.9);
            osc.frequency.linearRampToValueAtTime(440, now + 1.2);

            osc.start(now);
            osc.stop(now + 1.25);
        } catch {}
    }

    // Động cơ phản lực tăng tốc cực mạnh khi trả lời đúng (+5s, vút lên)
    playBoostRocket() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            
            // Âm vút bổng
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(260, now);
            osc.frequency.exponentialRampToValueAtTime(1040, now + 0.35);

            gain.gain.setValueAtTime(0.05, now);
            gain.gain.linearRampToValueAtTime(0.28, now + 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

            osc.start(now);
            osc.stop(now + 0.48);

            // Âm chuông thưởng may mắn đi kèm (ding)
            const bell = this.ctx.createOscillator();
            const bellGain = this.ctx.createGain();
            bell.connect(bellGain);
            bellGain.connect(this.ctx.destination);
            bell.type = 'sine';
            bell.frequency.setValueAtTime(1200, now + 0.1);
            bell.frequency.setValueAtTime(1600, now + 0.2);
            bellGain.gain.setValueAtTime(0.001, now);
            bellGain.gain.setValueAtTime(0.2, now + 0.1);
            bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

            bell.start(now + 0.1);
            bell.stop(now + 0.52);
        } catch {}
    }

    // Âm thanh mất lái / tụt độ cao khi trả lời sai (-2s, cảnh báo)
    playAltitudeDrop() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(450, now);
            osc.frequency.exponentialRampToValueAtTime(120, now + 0.35);

            gain.gain.setValueAtTime(0.25, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.38);

            osc.start(now);
            osc.stop(now + 0.4);
        } catch {}
    }

    // Tiếng cảnh báo nguy hiểm khi thời gian còn dưới 5s
    playDangerTick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.type = 'square';
            osc.frequency.setValueAtTime(800, now);

            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

            osc.start(now);
            osc.stop(now + 0.09);
        } catch {}
    }

    // Tiếng chạm vào đáp án
    playTap() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.type = 'sine';
            osc.frequency.setValueAtTime(700, now);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
            osc.start(now);
            osc.stop(now + 0.07);
        } catch {}
    }

    // Tiếng máy bay tiếp đất an toàn / kết thúc màn tăng tốc
    playLanding() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            // Hợp âm chiến thắng nhẹ nhàng
            [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
                const osc = this.ctx!.createOscillator();
                const gain = this.ctx!.createGain();
                osc.connect(gain);
                gain.connect(this.ctx!.destination);
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now + idx * 0.1);
                gain.gain.setValueAtTime(0.15, now + idx * 0.1);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.6);
                osc.start(now + idx * 0.1);
                osc.stop(now + idx * 0.1 + 0.65);
            });
        } catch {}
    }
}

export const airplaneSfx = new AirplaneSoundEffects();
