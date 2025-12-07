// app/dashboard/page.tsx
'use client'
import React, { useState } from 'react'

/**
 * Single-file Dashboard (React + Tailwind)
 * - Sidebar with icons (toggle)
 * - Admin dropdown
 * - 7 Sections (each with unique form + unique table)
 * - Each section opens on click
 * - Unique IDs/classes for forms/tables/buttons
 *
 * Usage: paste into app/dashboard/page.tsx (Next.js app router) or adapt to your React setup.
 */

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeSection, setActiveSection] = useState<
    | 'dashboard'
    | 'profile'
    | 'certifications'
    | 'tpa'
    | 'doctors'
    | 'addTreatments'
    | 'manageTreatments'
  >('dashboard')
  const [adminOpen, setAdminOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-gray-100 text-slate-800">
      {/* SIDEBAR */}
      <aside
        className={`transition-all duration-300 bg-white border-r shadow-sm ${
          sidebarOpen ? 'w-72' : 'w-20'
        }`}
      >
        {/* Logo + Toggle */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="logo" className="w-30 h-10 object-contain" />
          
          </div>
          <button
            className="p-2 rounded hover:bg-gray-50"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            {/* hamburger icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Profile */}
        <div className="p-4 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">PV</div>
            {sidebarOpen && (
              <div>
                <div className="font-medium">Hello, suddu Hashmi</div>
                <div className="text-xs text-emerald-600">● Online (Admin)</div>
              </div>
            )}
          </div>
        </div>

        {/* Nav */}
        <nav className="p-3 space-y-1 text-sm">
          <SidebarButton
            id="m_dashboard"
            open={sidebarOpen}
            label="Home"
            icon={IconHome}
            active={activeSection === 'dashboard'}
            onClick={() => setActiveSection('dashboard')}
          />
          <SidebarButton
            id="m_profile"
            open={sidebarOpen}
            label="Update Hospital Profile"
            icon={IconHospital}
            active={activeSection === 'profile'}
            onClick={() => setActiveSection('profile')}
          />
          <SidebarButton
            id="m_cert"
            open={sidebarOpen}
            label="Manage Certifications"
            icon={IconCertificate}
            active={activeSection === 'certifications'}
            onClick={() => setActiveSection('certifications')}
          />
          <SidebarButton
            id="m_tpa"
            open={sidebarOpen}
            label="Manage TPA List"
            icon={IconList}
            active={activeSection === 'tpa'}
            onClick={() => setActiveSection('tpa')}
          />
          <SidebarButton
            id="m_docs"
            open={sidebarOpen}
            label="Manage Doctors"
            icon={IconDoctor}
            active={activeSection === 'doctors'}
            onClick={() => setActiveSection('doctors')}
          />
          <SidebarButton
            id="m_addtreat"
            open={sidebarOpen}
            label="Add Treatments"
            icon={IconPlus}
            active={activeSection === 'addTreatments'}
            onClick={() => setActiveSection('addTreatments')}
          />
          <SidebarButton
            id="m_managetreat"
            open={sidebarOpen}
            label="Manage Treatments"
            icon={IconManage}
            active={activeSection === 'manageTreatments'}
            onClick={() => setActiveSection('manageTreatments')}
          />
        </nav>
      </aside>

      {/* MAIN */}
   <div className="flex-1 flex flex-col">

  {/* TOP HEADER */}
  <header className="
      flex items-center justify-between 
      bg-gradient-to-r from-[#2563eb] via-[#1d9fd9] to-[#0cc4b3]
      text-white px-6 py-4 shadow-lg
      backdrop-blur-xl
      border-b border-white/20
    ">

    {/* Left */}
    <div>
      <h1 className="text-2xl font-semibold flex items-center gap-2">
        Dashboard 
      </h1>

   
    </div>

    {/* Right */}
    <div className="flex items-center gap-6">

      {/* Help + Settings */}
   

      {/* Admin Dropdown */}
      <div className="relative">
        <button
          onClick={() => setAdminOpen(!adminOpen)}
          className="
            flex items-center gap-3 
            bg-white/20 px-3 py-2 
            rounded-xl text-sm
            hover:bg-white/30 transition
            border border-white/20
            shadow-md
          "
        >
          {/* profile icon */}
          <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center">
            <i className="bx bx-user text-white text-xl"></i>
          </div>

          <span className="opacity-95 font-medium">suddu Hashmi</span>

          <i className={`bx bx-chevron-down text-lg ${adminOpen ? "rotate-180" : ""} transition`}></i>
        </button>

        {/* DROPDOWN */}
        {adminOpen && (
          <div className="
              absolute right-0 mt-3 w-52 
              bg-white text-slate-700 
              rounded-xl shadow-xl z-50 
              border border-gray-100
              overflow-hidden
            "
          >
            <button className="w-full px-4 py-3 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
              <i className="bx bx-user-circle text-lg"></i> Profile
            </button>

            <button className="w-full px-4 py-3 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
              <i className="bx bx-cog text-lg"></i> Settings
            </button>

            <button className="w-full px-4 py-3 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
              <i className="bx bx-time text-lg"></i> Activity Log
            </button>

            <div className="border-t"></div>

            <button className="w-full px-4 py-3 text-left text-sm hover:bg-red-50 text-red-600 flex items-center gap-2">
              <i className="bx bx-log-out text-lg"></i> Logout
            </button>
          </div>
        )}
      </div>
    </div>
  </header>

  {/* PAGE BODY */}
  <main className="p-6 overflow-auto">
    {activeSection === 'dashboard' && <SectionDashboard />}
    {activeSection === 'profile' && <SectionProfile />}
    {activeSection === 'certifications' && <SectionCertifications />}
    {activeSection === 'tpa' && <SectionTpa />}
    {activeSection === 'doctors' && <SectionDoctors />}
    {activeSection === 'addTreatments' && <SectionAddTreatments />}
    {activeSection === 'manageTreatments' && <SectionManageTreatments />}
  </main>

</div>

    </div>
  )
}

/* -------------------------
   Section: Dashboard (cards grid like screenshot)
   ------------------------- */
function SectionDashboard() {

  const cards = [
    { id: 'c1', value: '0', label: 'Surgicals', footer: 'Total Treatments', icon: 'surgeon.png' },
    { id: 'c2', value: '0', label: 'Non Surgicals', footer: 'Total Treatments', icon: 'scalpel.png' },
    { id: 'c3', value: '0', label: 'Surgical', footer: 'Listed Treatments', icon: 'surgeon.png' },
    { id: 'c4', value: '0', label: 'Non Surgical', footer: 'Listed Treatments', icon: 'surgeon.png' },

    { id: 'c5', value: '0', label: 'Surgical', footer: 'Suspended', icon: 'surgeon.png' },
    { id: 'c6', value: '0', label: 'Non Surgical', footer: 'Suspended', icon: 'surgeon.png' },
    { id: 'c7', value: '0', label: 'Surgical', footer: 'Sponsored', icon: 'surgeon.png' },
    { id: 'c8', value: '0', label: 'Non Surgical', footer: 'Sponsored', icon: 'surgeon.png' },

    { id: 'c9', value: '0', label: 'Surgical', footer: 'Avg Cost', icon: 'surgeon.png' },
    { id: 'c10', value: '0', label: 'Non Surgical', footer: 'Avg Cost', icon: 'surgeon.png' },
    { id: 'c11', value: '0', label: 'Doctors', footer: 'Total Doctors', icon: 'surgeon.png' },
    { id: 'c12', value: '0', label: 'Reviews', footer: 'Total Reviews', icon: 'surgeon.png' },

    { id: 'c13', value: '0', label: 'Hip Replacement', footer: 'Most Reviewed', icon: 'surgeon.png' },
    { id: 'c14', value: '0', label: 'Rating', footer: 'Average Rating', icon: 'surgeon.png' },
    { id: 'c15', value: '0', label: 'Arm Amputation', footer: 'Top Rated', icon: 'surgeon.png' },
    { id: 'c16', value: '0', label: 'Likes', footer: 'Total Likes', icon: 'surgeon.png' }
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>

      {/* ======= NEW BOX DESIGN WITH IMAGE ICON ======= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map(card => (
          <div
            key={card.id}
            className="
              bg-white 
              rounded-2xl 
              shadow-xl 
              p-6 
              border border-gray-200 
              hover:shadow-2xl 
              hover:-translate-y-1 
              transition 
              duration-300
            "
          >

            {/* ICON IMAGE */}
            <div className="mb-3">
              <img 
                src={card.icon} 
                className="w-12 h-12 object-contain" 
                alt="icon" 
              />
            </div>

            {/* VALUE */}
            <div className="text-4xl font-bold text-gray-900">{card.value}</div>

            {/* LABEL */}
            <div className="mt-1 text-lg font-medium text-gray-600">
              {card.label}
            </div>

            {/* FOOTER */}
            <div className="mt-4 pt-3 text-sm border-t border-gray-200 text-gray-500">
              {card.footer}
            </div>
          </div>
        ))}
      </div>

      {/* ======= ANALYTICS SECTION ======= */}
    <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">

  {/* MAIN ANALYTICS CHART SECTION */}
  <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
    <h3 className="text-xl font-semibold mb-5">Monthly Analytics</h3>

    <div className="relative w-full h-72">

      {/* Background Grid */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="border-b border-gray-200 h-12"
          ></div>
        ))}
      </div>

      {/* Smooth Line Chart (Custom SVG) */}
      <svg className="w-full h-full relative z-10" viewBox="0 0 500 250" preserveAspectRatio="none">

        {/* Smooth curve path */}
        <path
          d="M0 180 
             C 80 120, 120 100, 160 140 
             C 200 180, 240 60, 280 110
             C 320 160, 380 100, 450 130"
          fill="none"
          stroke="url(#gradLine)"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Gradient for Line */}
        <defs>
          <linearGradient id="gradLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>

        {/* Dots on line */}
        {[
          { cx: 0, cy: 180 },
          { cx: 160, cy: 140 },
          { cx: 280, cy: 110 },
          { cx: 450, cy: 130 }
        ].map((p, index) => (
          <circle
            key={index}
            cx={p.cx}
            cy={p.cy}
            r="6"
            fill="#fff"
            stroke="#0ea5e9"
            strokeWidth="3"
          />
        ))}

      </svg>

      {/* Bar Chart at bottom */}
      <div className="absolute bottom-0 w-full flex items-end justify-between px-4 gap-4 z-0">
        {[30, 55, 80, 100, 70, 85, 45].map((h, i) => (
          <div
            key={i}
            className="w-6 bg-gradient-to-t from-indigo-500 to-blue-400 rounded-xl shadow"
            style={{ height: `${h}px` }}
          ></div>
        ))}
      </div>
    </div>

    {/* Legend */}
    <div className="mt-6 flex gap-10 text-sm">
      <div className="flex items-center gap-2">
        <span className="w-4 h-4 bg-blue-500 rounded-full"></span>
        <span>Traffic</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-4 h-4 bg-indigo-500 rounded-full"></span>
        <span>Patients</span>
      </div>
    </div>
  </div>

  {/* PERFORMANCE CARD */}
  <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-6 shadow-xl">
    <h4 className="text-xl font-semibold">Performance</h4>

    <div className="relative w-40 h-40 mx-auto mt-4">
      {/* Circle Progress Indicator */}
      <svg className="w-full h-full">
        <circle cx="80" cy="80" r="70" stroke="#ffffff30" strokeWidth="12" fill="none" />
        <circle
          cx="80"
          cy="80"
          r="70"
          stroke="#ffffff"
          strokeWidth="12"
          fill="none"
          strokeDasharray="440"
          strokeDashoffset="440"
          className="animate-[dash_2s_ease-out_forwards]"
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold">
        0%
      </div>
    </div>

    <p className="opacity-90 text-sm text-center mt-3">System Idle</p>
  </div>

</div>

<style>
{`
@keyframes dash {
  to {
    stroke-dashoffset: 330;
  }
}
`}
</style>


    </section>
  );
}


/* -------------------------
   Section: Update Hospital Profile (unique form)
   ------------------------- */
function SectionProfile() {
  const [profile, setProfile] = useState({
    hospitalName: 'Fair Health Hospital',
    address: '',
    city: '',
    phone: '',
    email: ''
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    alert('Profile saved (demo).')
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Update Hospital Profile</h2>

     <div className="bg-white rounded-2xl shadow-md p-6 relative">

  {/* ADD BUTTON - RIGHT SIDE */}
  <button
    type="button"
    className="absolute top-4 right-4 bg-sky-600 text-white px-4 py-2 rounded-lg shadow hover:bg-sky-700 transition"
  >
    + Add
  </button>

  {/* FORM */}
  <form
    id="form_profile_unique"
    onSubmit={handleSubmit}
    className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6"
  >
    {/* Hospital Name */}
    <div className="flex flex-col">
      <label className="text-sm font-semibold mb-1">Hospital Name</label>
      <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50">
        <i className="bx bxs-business text-gray-500 mr-2 text-lg"></i>
        <input
          value={profile.hospitalName}
          onChange={e => setProfile({ ...profile, hospitalName: e.target.value })}
          className="bg-transparent outline-none w-full"
          placeholder="Enter Hospital Name"
        />
      </div>
    </div>

    {/* Phone */}
    <div className="flex flex-col">
      <label className="text-sm font-semibold mb-1">Phone</label>
      <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50">
        <i className="bx bxs-phone text-gray-500 mr-2 text-lg"></i>
        <input
          value={profile.phone}
          onChange={e => setProfile({ ...profile, phone: e.target.value })}
          className="bg-transparent outline-none w-full"
          placeholder="Enter Phone Number"
        />
      </div>
    </div>

    {/* Address */}
    <div className="flex flex-col md:col-span-2">
      <label className="text-sm font-semibold mb-1">Address</label>
      <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50">
        <i className="bx bxs-map text-gray-500 mr-2 text-lg"></i>
        <input
          value={profile.address}
          onChange={e => setProfile({ ...profile, address: e.target.value })}
          className="bg-transparent outline-none w-full"
          placeholder="Enter Full Address"
        />
      </div>
    </div>

    {/* City */}
    <div className="flex flex-col">
      <label className="text-sm font-semibold mb-1">City</label>
      <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50">
        <i className="bx bxs-city text-gray-500 mr-2 text-lg"></i>
        <input
          value={profile.city}
          onChange={e => setProfile({ ...profile, city: e.target.value })}
          className="bg-transparent outline-none w-full"
          placeholder="Enter City"
        />
      </div>
    </div>

    {/* Email */}
    <div className="flex flex-col">
      <label className="text-sm font-semibold mb-1">Email</label>
      <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50">
        <i className="bx bxs-envelope text-gray-500 mr-2 text-lg"></i>
        <input
          value={profile.email}
          onChange={e => setProfile({ ...profile, email: e.target.value })}
          className="bg-transparent outline-none w-full"
          placeholder="Enter Email Address"
        />
      </div>
    </div>

    {/* BUTTON GROUP */}
    <div className="md:col-span-2 flex justify-end gap-3 mt-2">
      <button
        type="button"
        onClick={() => alert('Reset demo')}
        className="px-5 py-2 border rounded-lg hover:bg-gray-100 transition"
      >
        Reset
      </button>

      <button
        type="submit"
        className="px-6 py-2 bg-sky-600 text-white rounded-lg shadow hover:bg-sky-700 transition"
      >
        Save Profile
      </button>
    </div>

  </form>
</div>

    </section>
  )
}

/* -------------------------
   Section: Manage Certifications (form + table)
   ------------------------- */
function SectionCertifications() {
  const [rows, setRows] = useState([
    { id: 1, title: 'ISO 9001', year: 2020 },
    { id: 2, title: 'NABH', year: 2019 }
  ])
  const [form, setForm] = useState({ title: '', year: '' })

  function addRow(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title) return alert('Enter title')
    const newRow = { id: Date.now(), title: form.title, year: Number(form.year || new Date().getFullYear()) }
    setRows(prev => [newRow, ...prev])
    setForm({ title: '', year: '' })
  }

  function delRow(id: number) {
    setRows(prev => prev.filter(r => r.id !== id))
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Manage Certifications</h2>
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
       <div className="lg:col-span-2 bg-white p-4 rounded-xl shadow border border-gray-200">
  <div className="flex justify-between items-center mb-3">
    <h3 className="font-semibold text-lg">Certifications List</h3>
  </div>

  <div className="overflow-x-auto">
    <table className="w-full text-sm">
      <thead>
        <tr className="bg-gray-100 text-left">
          <th className="p-3 font-medium">Title</th>
          <th className="p-3 font-medium">Year</th>
          <th className="p-3 font-medium text-center">Actions</th>
        </tr>
      </thead>

      <tbody>
        {rows.map((r) => (
          <tr
            key={r.id}
            className="border-b hover:bg-gray-50 transition"
          >
            <td className="p-3">{r.title}</td>
            <td className="p-3">{r.year}</td>

            <td className="p-3">
              <div className="flex justify-center gap-3">

                {/* EDIT BUTTON */}
                <button
                  onClick={() => openEdit(r)}
                  className="px-3 py-1 rounded-full bg-blue-500 text-white text-xs flex items-center gap-1 hover:bg-blue-600 transition"
                >
                  <i className="bx bx-edit text-base"></i> Edit
                </button>

                {/* DELETE BUTTON */}
                <button
                  onClick={() => delRow(r.id)}
                  className="px-3 py-1 rounded-full bg-red-500 text-white text-xs flex items-center gap-1 hover:bg-red-600 transition"
                >
                  <i className="bx bx-trash text-base"></i> Delete
                </button>

              </div>
            </td>

          </tr>
        ))}
      </tbody>
    </table>
  </div>
   </div>

      </div>
    </section>
  )
}

/* -------------------------
   Section: Manage TPA List (form + table)
   ------------------------- */
function SectionTpa() {
  const [tpas, setTpas] = useState([
    { id: 1, name: 'TPA One', contact: '011-123456' },
    { id: 2, name: 'TPA Two', contact: '022-987654' }
  ])
  const [form, setForm] = useState({ name: '', contact: '' })

  function add(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name) return
    setTpas(prev => [{ id: Date.now(), name: form.name, contact: form.contact }, ...prev])
    setForm({ name: '', contact: '' })
  }

  function remove(id: number) {
    setTpas(prev => prev.filter(t => t.id !== id))
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Manage TPA List</h2>

      <div className="bg-white p-4 rounded shadow grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-12 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-2 text-left">TPA Name</th>
                <th className="p-2 text-left">Contact</th>
                <th className="p-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tpas.map(t => (
                <tr key={t.id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{t.name}</td>
                  <td className="p-2">{t.contact}</td>
                  <td className="p-2">
                    <button onClick={() => remove(t.id)} className="text-red-600">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* -------------------------
   Section: Manage Doctors (form + table + unique style)
   ------------------------- */
function SectionDoctors() {
  const [doctors, setDoctors] = useState([
    { id: 1, name: 'Dr. Aman', dept: 'Cardiology', phone: '9999999999' },
    { id: 2, name: 'Dr. Riya', dept: 'Orthopedics', phone: '8888888888' }
  ])
  const [form, setForm] = useState({ name: '', dept: '', phone: '' })

  function add(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name) return
    setDoctors(prev => [{ id: Date.now(), ...form }, ...prev])
    setForm({ name: '', dept: '', phone: '' })
  }

  function del(id: number) {
    setDoctors(prev => prev.filter(d => d.id !== id))
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Manage Doctors</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-12 bg-white p-4 rounded shadow">
          <h3 className="font-medium mb-3">Doctors List</h3>
          <div className="space-y-3">
            {doctors.map(d => (
              <div key={d.id} className="flex items-center justify-between p-3 border rounded hover:bg-gray-50">
                <div>
                  <div className="font-medium">{d.name}</div>
                  <div className="text-xs opacity-80">{d.dept} • {d.phone}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => alert('Edit demo')} className="text-blue-600 text-sm">Edit</button>
                  <button onClick={() => del(d.id)} className="text-red-600 text-sm">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------
   Section: Add Treatments (unique form & preview)
   ------------------------- */
function SectionAddTreatments() {
  const [preview, setPreview] = useState(null as any)
  const [form, setForm] = useState({
    title: '',
    category: 'Surgical',
    cost: '',
    desc: ''
  })

  function save(e: React.FormEvent) {
    e.preventDefault()
    setPreview({...form, id: Date.now()})
    alert('Treatment added to preview (demo).')
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Add Treatments</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form id="form_addt_unique" onSubmit={save} className="lg:col-span-1 bg-white p-4 rounded shadow space-y-3">
          <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Treatment Title" className="w-full border px-3 py-2 rounded" />
          <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full border px-3 py-2 rounded">
            <option>Surgical</option>
            <option>Non Surgical</option>
          </select>
          <input value={form.cost} onChange={e => setForm({...form, cost: e.target.value})} placeholder="Average Cost" className="w-full border px-3 py-2 rounded" />
          <textarea value={form.desc} onChange={e => setForm({...form, desc: e.target.value})} placeholder="Short Description" className="w-full border px-3 py-2 rounded" />
          <button className="w-full bg-amber-500 text-white py-2 rounded">Add Treatment</button>
        </form>

        <div className="lg:col-span-2">
          <h3 className="font-medium mb-2">Preview / Recent Additions</h3>
          <div className="space-y-3">
            {preview ? (
              <div className="bg-white p-4 rounded shadow flex justify-between items-start">
                <div>
                  <div className="font-semibold">{preview.title}</div>
                  <div className="text-xs opacity-80">{preview.category} • ₹{preview.cost}</div>
                  <div className="mt-2 text-sm">{preview.desc}</div>
                </div>
                <div className="text-sm opacity-70">ID: {preview.id}</div>
              </div>
            ) : (
              <div className="bg-white p-6 rounded shadow text-center text-sm opacity-80">No preview yet. Fill form to preview.</div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------
   Section: Manage Treatments (list + search + edit/delete)
   ------------------------- */
function SectionManageTreatments() {
  const [items, setItems] = useState([
    { id: 1, title: 'Hip Replacement', category: 'Surgical', cost: 120000 },
    { id: 2, title: 'Knee Replacement', category: 'Surgical', cost: 90000 },
    { id: 3, title: 'Appendectomy', category: 'Surgical', cost: 45000 }
  ])
  const [q, setQ] = useState('')
  const [editing, setEditing] = useState(null as any)

  function remove(id: number) {
    setItems(prev => prev.filter(i => i.id !== id))
  }

  function startEdit(item: any) {
    setEditing({...item})
  }

  function saveEdit(e: React.FormEvent) {
    e.preventDefault()
    setItems(prev => prev.map(it => it.id === editing.id ? editing : it))
    setEditing(null)
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Manage Treatments</h2>

      <div className="mb-4 flex gap-3">
        <input className="border px-3 py-2 rounded w-64" placeholder="Search treatment..." value={q} onChange={e => setQ(e.target.value)} />
        <button className="bg-sky-600 text-white px-3 py-2 rounded" onClick={() => setQ('')}>Clear</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* list */}
        <div className="lg:col-span-2 bg-white p-4 rounded shadow">
          <div className="space-y-2">
            {items.filter(it => it.title.toLowerCase().includes(q.toLowerCase())).map(it => (
              <div key={it.id} className="flex items-center justify-between p-3 border rounded hover:bg-gray-50">
                <div>
                  <div className="font-medium">{it.title}</div>
                  <div className="text-xs opacity-80">{it.category} • ₹{it.cost}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(it)} className="text-indigo-600 text-sm">Edit</button>
                  <button onClick={() => remove(it.id)} className="text-red-600 text-sm">Delete</button>
                </div>
              </div>
            ))}
            {items.length === 0 && <div className="text-sm opacity-80 p-4">No treatments available.</div>}
          </div>
        </div>

        {/* edit panel */}
        <div className="bg-white p-4 rounded shadow">
          {editing ? (
            <form id="form_edit_treat_unique" onSubmit={saveEdit} className="space-y-2">
              <input value={editing.title} onChange={e => setEditing({...editing, title: e.target.value})} className="w-full border px-3 py-2 rounded" />
              <input value={editing.category} onChange={e => setEditing({...editing, category: e.target.value})} className="w-full border px-3 py-2 rounded" />
              <input value={editing.cost} onChange={e => setEditing({...editing, cost: Number((e.target as any).value)})} className="w-full border px-3 py-2 rounded" />
              <div className="flex gap-2 justify-end">
                <button type="button" onClick={() => setEditing(null)} className="px-3 py-1 border rounded">Cancel</button>
                <button type="submit" className="px-3 py-1 bg-amber-500 text-white rounded">Save</button>
              </div>
            </form>
          ) : (
            <div className="text-sm opacity-80">Select a treatment to edit.</div>
          )}
        </div>
      </div>
    </section>
  )
}

/* -------------------------
   Sidebar button component with icon
   ------------------------- */
function SidebarButton({ id, open, label, icon: Icon, active, onClick }: any) {
  return (
    <div id={id} onClick={onClick} className={`flex items-center gap-3 cursor-pointer px-3 py-2 rounded ${active ? 'bg-sky-50' : 'hover:bg-gray-50'}`}>
      <div className="w-8 h-8 flex items-center justify-center rounded bg-slate-100">
        <Icon />
      </div>
      {open && <div className="text-sm">{label}</div>}
    </div>
  )
}

/* -------------------------
   Simple inline SVG icons
   ------------------------- */
function IconHome() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 11.5L12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V11.5z" stroke="#334155" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
  )
}
function IconHospital() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" stroke="#334155" strokeWidth="1.4"/><path d="M8 7h8M12 7v10" stroke="#334155" strokeWidth="1.4" strokeLinecap="round"/></svg>
  )
}
function IconCertificate() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2l3 5 5 .8-3.8 3 1 5-4.2-2L8 16l1-5L5 8.8 10 7l2-5z" stroke="#334155" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/></svg>
  )
}
function IconList() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
  )
}
function IconDoctor() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" stroke="#334155" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
  )
}
function IconPlus() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
  )
}
function IconManage() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="#334155" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
  )
}
