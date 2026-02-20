import { useState } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --clay: #C4622D;
    --clay-light: #E8845A;
    --clay-dark: #8B3D16;
    --sand: #F5EFE0;
    --sand-dark: #EDE3CC;
    --earth: #2C1A0E;
    --earth-mid: #5C3A1E;
    --green: #2D6A4F;
    --green-light: #52B788;
    --amber: #E9C46A;
    --white: #FDFAF4;
  }

  body { font-family: 'DM Sans', sans-serif; background: var(--sand); color: var(--earth); min-height: 100vh; }

  .app { display: flex; min-height: 100vh; }

  .sidebar {
    width: 260px; min-height: 100vh; background: var(--earth);
    display: flex; flex-direction: column; position: fixed; top: 0; left: 0; overflow: hidden;
  }

  .sidebar-top { padding: 28px 24px 24px; border-bottom: 1px solid rgba(255,255,255,0.08); }
  .logo { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 28px; color: var(--clay-light); letter-spacing: -0.5px; }
  .logo-sub { font-size: 11px; color: rgba(255,255,255,0.35); letter-spacing: 1.5px; text-transform: uppercase; margin-top: 2px; }

  .nav { padding: 20px 12px; flex: 1; }
  .nav-label { font-size: 10px; color: rgba(255,255,255,0.25); letter-spacing: 2px; text-transform: uppercase; padding: 0 12px; margin: 16px 0 6px; }
  .nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 10px; cursor: pointer; color: rgba(255,255,255,0.5); font-size: 14px; font-weight: 500; transition: all 0.15s; margin-bottom: 2px; }
  .nav-item:hover { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.85); }
  .nav-item.active { background: var(--clay); color: white; }

  .sidebar-footer { padding: 16px 24px; border-top: 1px solid rgba(255,255,255,0.08); }
  .user-pill { display: flex; align-items: center; gap: 10px; }
  .avatar { width: 34px; height: 34px; border-radius: 50%; background: var(--clay); display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-weight: 700; font-size: 13px; color: white; flex-shrink: 0; }
  .user-name { font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.75); }
  .user-role { font-size: 11px; color: rgba(255,255,255,0.35); }

  .main { margin-left: 260px; flex: 1; min-height: 100vh; }

  .topbar { background: var(--white); padding: 18px 36px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--sand-dark); position: sticky; top: 0; z-index: 10; }
  .page-title { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 700; }

  .btn { display: inline-flex; align-items: center; gap: 6px; padding: 9px 18px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; border: none; font-family: 'DM Sans', sans-serif; transition: all 0.15s; }
  .btn-primary { background: var(--clay); color: white; }
  .btn-primary:hover { background: var(--clay-dark); }
  .btn-ghost { background: transparent; color: var(--earth-mid); }
  .btn-ghost:hover { background: var(--sand-dark); }
  .btn-green { background: var(--green); color: white; }
  .btn-green:hover { background: #1d4d38; }
  .btn-sm { padding: 6px 12px; font-size: 12px; }

  .content { padding: 32px 36px; }

  .stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 28px; }
  .stat-card { background: var(--white); border-radius: 16px; padding: 22px 24px; border: 1px solid var(--sand-dark); position: relative; overflow: hidden; }
  .stat-card::before { content: ''; position: absolute; top: 0; right: 0; width: 80px; height: 80px; border-radius: 50%; transform: translate(20px, -20px); opacity: 0.12; }
  .stat-card.clay::before { background: var(--clay); }
  .stat-card.green::before { background: var(--green); }
  .stat-card.amber::before { background: var(--amber); }
  .stat-card.earth::before { background: var(--earth); }
  .stat-label { font-size: 11px; color: var(--earth-mid); letter-spacing: 1px; text-transform: uppercase; font-weight: 500; margin-bottom: 10px; }
  .stat-value { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 700; color: var(--earth); line-height: 1; }
  .stat-sub { font-size: 12px; color: var(--earth-mid); margin-top: 6px; }
  .stat-badge { display: inline-block; font-size: 11px; padding: 2px 8px; border-radius: 20px; font-weight: 600; margin-top: 6px; }
  .badge-up { background: #d1fae5; color: #065f46; }

  .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .section-title { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; }

  .groups-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 28px; }

  .group-card { background: var(--white); border-radius: 16px; border: 1px solid var(--sand-dark); overflow: hidden; cursor: pointer; transition: all 0.2s; }
  .group-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(44,26,14,0.08); }
  .group-card-header { padding: 20px 20px 16px; border-bottom: 1px solid var(--sand-dark); }
  .group-name-row { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 6px; }
  .group-name { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; }
  .status-dot { width: 8px; height: 8px; border-radius: 50%; margin-top: 5px; flex-shrink: 0; }
  .dot-active { background: var(--green-light); }
  .dot-pending { background: var(--amber); }
  .group-desc { font-size: 12px; color: var(--earth-mid); margin-bottom: 12px; }
  .group-meta { display: flex; gap: 12px; }
  .meta-chip { font-size: 11px; background: var(--sand); padding: 3px 10px; border-radius: 20px; color: var(--earth-mid); font-weight: 500; }
  .group-card-body { padding: 16px 20px; }

  .progress-label { display: flex; justify-content: space-between; font-size: 12px; color: var(--earth-mid); margin-bottom: 6px; }
  .progress-bar { height: 6px; background: var(--sand-dark); border-radius: 3px; overflow: hidden; margin-bottom: 12px; }
  .progress-fill { height: 100%; background: var(--clay); border-radius: 3px; transition: width 0.5s; }

  .members-row { display: flex; align-items: center; justify-content: space-between; }
  .member-avatars { display: flex; }
  .mini-avatar { width: 26px; height: 26px; border-radius: 50%; border: 2px solid var(--white); display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; margin-left: -6px; color: white; }
  .mini-avatar:first-child { margin-left: 0; }
  .more-count { font-size: 11px; color: var(--earth-mid); margin-left: 6px; }
  .next-payout { font-size: 11px; color: var(--earth-mid); }
  .next-payout strong { color: var(--clay); font-weight: 600; }

  .table-card { background: var(--white); border-radius: 16px; border: 1px solid var(--sand-dark); overflow: hidden; }
  .table-header { padding: 16px 24px; border-bottom: 1px solid var(--sand-dark); display: flex; align-items: center; justify-content: space-between; }

  .search-input { padding: 8px 14px; border: 1.5px solid var(--sand-dark); border-radius: 8px; font-family: 'DM Sans', sans-serif; font-size: 13px; color: var(--earth); background: var(--sand); outline: none; width: 220px; transition: border 0.15s; }
  .search-input:focus { border-color: var(--clay); background: white; }
  .search-input::placeholder { color: rgba(92,58,30,0.4); }

  table { width: 100%; border-collapse: collapse; }
  th { text-align: left; font-size: 11px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: var(--earth-mid); padding: 12px 24px; border-bottom: 1px solid var(--sand-dark); background: var(--sand); }
  td { padding: 14px 24px; border-bottom: 1px solid var(--sand-dark); font-size: 13px; }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: #faf7f0; }

  .status-pill { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; }
  .pill-active { background: #d1fae5; color: #065f46; }
  .pill-pending { background: #fef3c7; color: #92400e; }
  .pill-inactive { background: #f1f5f9; color: #64748b; }
  .amount { font-family: 'Syne', sans-serif; font-weight: 600; }

  .modal-overlay { position: fixed; inset: 0; background: rgba(44,26,14,0.5); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; z-index: 100; animation: fadeIn 0.15s; }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .modal { background: var(--white); border-radius: 20px; width: 480px; max-width: 95vw; overflow: hidden; animation: slideUp 0.2s; box-shadow: 0 24px 60px rgba(44,26,14,0.2); }
  .modal-head { padding: 24px 28px 20px; border-bottom: 1px solid var(--sand-dark); display: flex; align-items: center; justify-content: space-between; }
  .modal-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; }
  .close-btn { width: 32px; height: 32px; border-radius: 8px; background: var(--sand); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 16px; color: var(--earth-mid); }
  .close-btn:hover { background: var(--sand-dark); }
  .modal-body { padding: 24px 28px; }
  .form-group { margin-bottom: 18px; }
  .form-label { display: block; font-size: 12px; font-weight: 600; color: var(--earth-mid); letter-spacing: 0.5px; margin-bottom: 6px; text-transform: uppercase; }
  .form-input, .form-select { width: 100%; padding: 10px 14px; border: 1.5px solid var(--sand-dark); border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 14px; color: var(--earth); background: var(--sand); outline: none; transition: border 0.15s; appearance: none; }
  .form-input:focus, .form-select:focus { border-color: var(--clay); background: white; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .modal-footer { padding: 16px 28px 24px; display: flex; justify-content: flex-end; gap: 10px; }

  .activity-list { padding: 0 24px; }
  .activity-item { display: flex; align-items: flex-start; gap: 12px; padding: 14px 0; border-bottom: 1px solid var(--sand-dark); }
  .activity-item:last-child { border-bottom: none; }
  .activity-icon { width: 34px; height: 34px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0; }
  .icon-green { background: #d1fae5; }
  .icon-clay { background: #fee5d9; }
  .icon-amber { background: #fef3c7; }
  .activity-text { font-size: 13px; line-height: 1.4; }
  .activity-text strong { font-weight: 600; }
  .activity-time { font-size: 11px; color: var(--earth-mid); margin-top: 2px; }

  .two-col { display: grid; grid-template-columns: 1fr 340px; gap: 20px; }
`;

const GROUPS_DATA = [
  { id: 1, name: "Ikeja Ajo Circle", desc: "Weekly contributions among Lagos traders", members: 12, target: 600000, saved: 420000, cycle: "Weekly", status: "active", nextPayout: "Mar 1", colors: ["#C4622D","#E8845A","#8B3D16","#5C3A1E","#2C1A0E"], initials: ["AO","FK","BN","YA"] },
  { id: 2, name: "Victoria Island Save", desc: "Monthly esusu for business owners", members: 8, target: 1200000, saved: 800000, cycle: "Monthly", status: "active", nextPayout: "Mar 15", colors: ["#2D6A4F","#52B788","#1d4d38","#C4622D","#5C3A1E"], initials: ["CU","JO","ME","TB"] },
  { id: 3, name: "Surulere Women's Group", desc: "Bi-weekly savings for school fees", members: 20, target: 400000, saved: 280000, cycle: "Bi-weekly", status: "active", nextPayout: "Feb 28", colors: ["#E9C46A","#C4622D","#2D6A4F","#8B3D16","#2C1A0E"], initials: ["RK","AB","FO","NK"] },
  { id: 4, name: "Abuja Tech Savers", desc: "Monthly group for tech professionals", members: 6, target: 900000, saved: 150000, cycle: "Monthly", status: "pending", nextPayout: "Apr 1", colors: ["#5C3A1E","#C4622D","#2D6A4F","#2C1A0E","#E8845A"], initials: ["EB","IO","AD","PO"] },
  { id: 5, name: "Kano Traders Circle", desc: "Daily contributions for market traders", members: 15, target: 300000, saved: 195000, cycle: "Daily", status: "active", nextPayout: "Feb 22", colors: ["#2D6A4F","#52B788","#C4622D","#E9C46A","#8B3D16"], initials: ["HM","AU","YI","BK"] },
  { id: 6, name: "Port Harcourt Esusu", desc: "Weekly savings for housing goals", members: 10, target: 800000, saved: 64000, cycle: "Weekly", status: "pending", nextPayout: "Mar 8", colors: ["#8B3D16","#C4622D","#2D6A4F","#5C3A1E","#2C1A0E"], initials: ["TE","KA","FN","OM"] },
];

const MEMBERS_DATA = [
  { id: 1, name: "Amaka Okoye", initials: "AO", color: "#C4622D", group: "Ikeja Ajo Circle", role: "Champion", contributed: 35000, status: "active", joined: "Jan 2024", phone: "+234 801 234 5678" },
  { id: 2, name: "Funmi Kale", initials: "FK", color: "#2D6A4F", group: "Ikeja Ajo Circle", role: "Member", contributed: 35000, status: "active", joined: "Jan 2024", phone: "+234 802 345 6789" },
  { id: 3, name: "Bayo Nwosu", initials: "BN", color: "#E9C46A", group: "Victoria Island Save", role: "Champion", contributed: 100000, status: "active", joined: "Nov 2023", phone: "+234 803 456 7890" },
  { id: 4, name: "Yemi Adeyemi", initials: "YA", color: "#8B3D16", group: "Ikeja Ajo Circle", role: "Member", contributed: 21000, status: "pending", joined: "Feb 2024", phone: "+234 804 567 8901" },
  { id: 5, name: "Chioma Uche", initials: "CU", color: "#52B788", group: "Victoria Island Save", role: "Member", contributed: 100000, status: "active", joined: "Nov 2023", phone: "+234 805 678 9012" },
  { id: 6, name: "Emeka Bright", initials: "EB", color: "#5C3A1E", group: "Abuja Tech Savers", role: "Champion", contributed: 25000, status: "active", joined: "Feb 2024", phone: "+234 806 789 0123" },
  { id: 7, name: "Rashida Kano", initials: "RK", color: "#C4622D", group: "Surulere Women's Group", role: "Champion", contributed: 14000, status: "active", joined: "Dec 2023", phone: "+234 807 890 1234" },
  { id: 8, name: "Taiwo Ebuka", initials: "TE", color: "#2D6A4F", group: "Port Harcourt Esusu", role: "Member", contributed: 6400, status: "pending", joined: "Feb 2024", phone: "+234 808 901 2345" },
];

const ACTIVITY = [
  { icon: "💰", cls: "icon-green", text: <><strong>Amaka Okoye</strong> contributed ₦5,000 to <strong>Ikeja Ajo Circle</strong></>, time: "2 min ago" },
  { icon: "👤", cls: "icon-clay", text: <><strong>Emeka Bright</strong> joined <strong>Abuja Tech Savers</strong></>, time: "18 min ago" },
  { icon: "🎉", cls: "icon-amber", text: <><strong>Bayo Nwosu</strong> received payout of <strong>₦800,000</strong></>, time: "1 hr ago" },
  { icon: "💰", cls: "icon-green", text: <><strong>Chioma Uche</strong> contributed ₦100,000 to <strong>Victoria Island Save</strong></>, time: "2 hr ago" },
  { icon: "⚠️", cls: "icon-amber", text: <><strong>Yemi Adeyemi</strong> missed contribution deadline</>, time: "5 hr ago" },
];

const fmt = (n) => "₦" + n.toLocaleString("en-NG");
const pct = (a, b) => Math.round((a / b) * 100);
const COLORS = ["#C4622D","#2D6A4F","#52B788","#8B3D16","#E9C46A","#5C3A1E"];

function GroupCard({ g, onClick }) {
  const p = pct(g.saved, g.target);
  return (
    <div className="group-card" onClick={() => onClick && onClick(g)}>
      <div className="group-card-header">
        <div className="group-name-row">
          <span className="group-name">{g.name}</span>
          <span className={`status-dot ${g.status === "active" ? "dot-active" : "dot-pending"}`} />
        </div>
        <div className="group-desc">{g.desc}</div>
        <div className="group-meta">
          <span className="meta-chip">⏱ {g.cycle}</span>
          <span className="meta-chip">👥 {g.members}</span>
        </div>
      </div>
      <div className="group-card-body">
        <div className="progress-label">
          <span>Savings</span>
          <span><strong>{fmt(g.saved)}</strong> / {fmt(g.target)}</span>
        </div>
        <div className="progress-bar"><div className="progress-fill" style={{ width: p + "%" }} /></div>
        <div className="members-row">
          <div style={{ display: "flex", alignItems: "center" }}>
            <div className="member-avatars">
              {g.initials.slice(0, 4).map((ini, i) => (
                <div key={i} className="mini-avatar" style={{ background: g.colors[i] }}>{ini}</div>
              ))}
            </div>
            {g.members > 4 && <span className="more-count">+{g.members - 4}</span>}
          </div>
          <div className="next-payout">Next: <strong>{g.nextPayout}</strong></div>
        </div>
      </div>
    </div>
  );
}

function CreateGroupModal({ onClose, onSave }) {
  const [f, setF] = useState({ name: "", desc: "", cycle: "Weekly", target: "", maxMembers: "" });
  const s = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <span className="modal-title">Create New Group</span>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-group"><label className="form-label">Group Name</label><input className="form-input" placeholder="e.g. Ikoyi Savings Circle" value={f.name} onChange={s("name")} /></div>
          <div className="form-group"><label className="form-label">Description</label><input className="form-input" placeholder="What is this group saving for?" value={f.desc} onChange={s("desc")} /></div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Cycle</label>
              <select className="form-select" value={f.cycle} onChange={s("cycle")}><option>Daily</option><option>Weekly</option><option>Bi-weekly</option><option>Monthly</option></select>
            </div>
            <div className="form-group"><label className="form-label">Max Members</label><input className="form-input" type="number" placeholder="e.g. 12" value={f.maxMembers} onChange={s("maxMembers")} /></div>
          </div>
          <div className="form-group"><label className="form-label">Savings Target (₦)</label><input className="form-input" type="number" placeholder="e.g. 500000" value={f.target} onChange={s("target")} /></div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => { if(f.name) { onSave(f); onClose(); } }}>Create Group</button>
        </div>
      </div>
    </div>
  );
}

function AddMemberModal({ groups, onClose, onSave }) {
  const [f, setF] = useState({ name: "", phone: "", group: groups[0]?.name || "", role: "Member" });
  const s = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <span className="modal-title">Add Member</span>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" placeholder="e.g. Ngozi Adeyemi" value={f.name} onChange={s("name")} /></div>
          <div className="form-group"><label className="form-label">Phone Number</label><input className="form-input" placeholder="+234 800 000 0000" value={f.phone} onChange={s("phone")} /></div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Group</label>
              <select className="form-select" value={f.group} onChange={s("group")}>{groups.map(g => <option key={g.id}>{g.name}</option>)}</select>
            </div>
            <div className="form-group"><label className="form-label">Role</label>
              <select className="form-select" value={f.role} onChange={s("role")}><option>Member</option><option>Champion</option></select>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-green" onClick={() => { if(f.name) { onSave(f); onClose(); } }}>Add Member</button>
        </div>
      </div>
    </div>
  );
}

function GroupDetailModal({ group, members, onClose }) {
  const gm = members.filter(m => m.group === group.name);
  const p = pct(group.saved, group.target);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ width: 560 }} onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <div><div className="modal-title">{group.name}</div><div style={{ fontSize: 12, color: "var(--earth-mid)", marginTop: 3 }}>{group.desc}</div></div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
            {[["Total Saved", fmt(group.saved)], ["Target", fmt(group.target)], ["Members", group.members]].map(([l, v]) => (
              <div key={l} style={{ background: "var(--sand)", borderRadius: 10, padding: "12px 14px" }}>
                <div style={{ fontSize: 11, color: "var(--earth-mid)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{l}</div>
                <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18 }}>{v}</div>
              </div>
            ))}
          </div>
          <div className="progress-label"><span style={{ fontSize: 12 }}>Progress</span><span style={{ fontSize: 12, fontWeight: 600 }}>{p}%</span></div>
          <div className="progress-bar" style={{ marginBottom: 20 }}><div className="progress-fill" style={{ width: p + "%" }} /></div>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Members in this group ({gm.length})</div>
          {gm.length === 0 && <div style={{ fontSize: 13, color: "var(--earth-mid)" }}>No members yet</div>}
          {gm.map(m => (
            <div key={m.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--sand-dark)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div className="mini-avatar" style={{ background: m.color, width: 32, height: 32, fontSize: 11 }}>{m.initials}</div>
                <div><div style={{ fontSize: 13, fontWeight: 600 }}>{m.name}</div><div style={{ fontSize: 11, color: "var(--earth-mid)" }}>{m.role} · {m.phone}</div></div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 600, fontSize: 13 }}>{fmt(m.contributed)}</div>
                <span className={`status-pill ${m.status === "active" ? "pill-active" : "pill-pending"}`}>{m.status}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="modal-footer"><button className="btn btn-ghost" onClick={onClose}>Close</button></div>
      </div>
    </div>
  );
}

function Dashboard({ groups, members }) {
  const totalSaved = groups.reduce((s, g) => s + g.saved, 0);
  const totalTarget = groups.reduce((s, g) => s + g.target, 0);
  return (
    <div className="content">
      <div className="stats-row">
        <div className="stat-card clay"><div className="stat-label">Total Savings</div><div className="stat-value">{fmt(totalSaved)}</div><div className="stat-badge badge-up">↑ 12% this month</div></div>
        <div className="stat-card green"><div className="stat-label">Active Groups</div><div className="stat-value">{groups.filter(g => g.status==="active").length}</div><div className="stat-sub">of {groups.length} total</div></div>
        <div className="stat-card amber"><div className="stat-label">Total Members</div><div className="stat-value">{members.length}</div><div className="stat-badge badge-up">↑ 3 this week</div></div>
        <div className="stat-card earth"><div className="stat-label">Avg. Completion</div><div className="stat-value">{pct(totalSaved, totalTarget)}%</div><div className="stat-sub">across all groups</div></div>
      </div>
      <div className="two-col">
        <div>
          <div className="section-header"><span className="section-title">Recent Groups</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {groups.slice(0, 4).map(g => <GroupCard key={g.id} g={g} onClick={() => {}} />)}
          </div>
        </div>
        <div>
          <div className="section-header"><span className="section-title">Activity Feed</span></div>
          <div className="table-card">
            <div className="activity-list">
              {ACTIVITY.map((a, i) => (
                <div key={i} className="activity-item">
                  <div className={`activity-icon ${a.cls}`}>{a.icon}</div>
                  <div><div className="activity-text">{a.text}</div><div className="activity-time">{a.time}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GroupsPage({ groups, setGroups, members }) {
  const [showCreate, setShowCreate] = useState(false);
  const [detail, setDetail] = useState(null);
  const handleCreate = (f) => {
    setGroups([{ id: groups.length+1, name: f.name, desc: f.desc||"New savings group", members: 1, target: parseInt(f.target)||500000, saved: 0, cycle: f.cycle, status: "pending", nextPayout: "TBD", colors: COLORS, initials: ["YO"] }, ...groups]);
  };
  return (
    <div className="content">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div style={{ fontFamily: "Syne", fontSize: 14, color: "var(--earth-mid)" }}>{groups.filter(g=>g.status==="active").length} active · {groups.filter(g=>g.status==="pending").length} pending</div>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>＋ New Group</button>
      </div>
      <div className="groups-grid">{groups.map(g => <GroupCard key={g.id} g={g} onClick={setDetail} />)}</div>
      {showCreate && <CreateGroupModal onClose={() => setShowCreate(false)} onSave={handleCreate} />}
      {detail && <GroupDetailModal group={detail} members={members} onClose={() => setDetail(null)} />}
    </div>
  );
}

function MembersPage({ members, setMembers, groups }) {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState("All");
  const handleAdd = (f) => {
    const initials = f.name.split(" ").map(w=>w[0]).join("").toUpperCase().slice(0,2);
    setMembers([{ id: members.length+1, name: f.name, initials, color: COLORS[members.length % COLORS.length], group: f.group, role: f.role, contributed: 0, status: "pending", joined: "Feb 2024", phone: f.phone||"—" }, ...members]);
  };
  const filtered = members.filter(m => {
    const ms = m.name.toLowerCase().includes(search.toLowerCase()) || m.group.toLowerCase().includes(search.toLowerCase());
    const mf = filter==="All" || m.status===filter.toLowerCase() || m.role===filter;
    return ms && mf;
  });
  return (
    <div className="content">
      <div className="stats-row" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
        <div className="stat-card clay"><div className="stat-label">Total Members</div><div className="stat-value">{members.length}</div></div>
        <div className="stat-card green"><div className="stat-label">Active</div><div className="stat-value">{members.filter(m=>m.status==="active").length}</div></div>
        <div className="stat-card amber"><div className="stat-label">Champions</div><div className="stat-value">{members.filter(m=>m.role==="Champion").length}</div></div>
      </div>
      <div className="table-card">
        <div className="table-header">
          <span className="section-title">All Members</span>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input className="search-input" placeholder="🔍  Search..." value={search} onChange={e => setSearch(e.target.value)} />
            <select className="form-select" style={{ width: "auto", padding: "8px 12px", fontSize: 13 }} value={filter} onChange={e => setFilter(e.target.value)}>
              <option>All</option><option>Active</option><option>Pending</option><option>Champion</option><option>Member</option>
            </select>
            <button className="btn btn-green btn-sm" onClick={() => setShowAdd(true)}>＋ Add</button>
          </div>
        </div>
        <table>
          <thead><tr><th>Member</th><th>Group</th><th>Role</th><th>Contributed</th><th>Status</th><th>Joined</th></tr></thead>
          <tbody>
            {filtered.map(m => (
              <tr key={m.id}>
                <td><div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div className="mini-avatar" style={{ background: m.color, width:32, height:32, fontSize:11 }}>{m.initials}</div>
                  <div><div style={{ fontWeight:600, fontSize:13 }}>{m.name}</div><div style={{ fontSize:11, color:"var(--earth-mid)" }}>{m.phone}</div></div>
                </div></td>
                <td style={{ fontSize:13, color:"var(--earth-mid)" }}>{m.group}</td>
                <td><span className={`status-pill ${m.role==="Champion"?"pill-active":"pill-inactive"}`}>{m.role}</span></td>
                <td><span className="amount">{fmt(m.contributed)}</span></td>
                <td><span className={`status-pill ${m.status==="active"?"pill-active":"pill-pending"}`}>{m.status}</span></td>
                <td style={{ color:"var(--earth-mid)", fontSize:12 }}>{m.joined}</td>
              </tr>
            ))}
            {filtered.length===0 && <tr><td colSpan={6} style={{ textAlign:"center", color:"var(--earth-mid)", padding:"32px" }}>No members found</td></tr>}
          </tbody>
        </table>
      </div>
      {showAdd && <AddMemberModal groups={groups} onClose={() => setShowAdd(false)} onSave={handleAdd} />}
    </div>
  );
}

const PAGES = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "groups", label: "Groups", icon: "◈" },
  { id: "members", label: "Members", icon: "◎" },
];

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [groups, setGroups] = useState(GROUPS_DATA);
  const [members, setMembers] = useState(MEMBERS_DATA);
  const titles = { dashboard: "Overview", groups: "Savings Groups", members: "Members" };

  return (
    <>
      <style>{style}</style>
      <div className="app">
        <nav className="sidebar">
          <div className="sidebar-top">
            <div className="logo">Sendee</div>
            <div className="logo-sub">Community Savings</div>
          </div>
          <div className="nav">
            <div className="nav-label">Navigation</div>
            {PAGES.map(p => (
              <div key={p.id} className={`nav-item ${page===p.id?"active":""}`} onClick={() => setPage(p.id)}>
                <span style={{ fontSize: 16, width: 20, textAlign: "center" }}>{p.icon}</span>
                {p.label}
              </div>
            ))}
          </div>
          <div className="sidebar-footer">
            <div className="user-pill">
              <div className="avatar">YO</div>
              <div><div className="user-name">Yemi Okonkwo</div><div className="user-role">Admin</div></div>
            </div>
          </div>
        </nav>
        <main className="main">
          <div className="topbar">
            <span className="page-title">{titles[page]}</span>
            <div style={{ display:"flex", gap:8 }}>
              <button className="btn btn-ghost btn-sm">🔔</button>
              <button className="btn btn-ghost btn-sm">⚙</button>
            </div>
          </div>
          {page === "dashboard" && <Dashboard groups={groups} members={members} />}
          {page === "groups" && <GroupsPage groups={groups} setGroups={setGroups} members={members} />}
          {page === "members" && <MembersPage members={members} setMembers={setMembers} groups={groups} />}
        </main>
      </div>
    </>
  );
}
