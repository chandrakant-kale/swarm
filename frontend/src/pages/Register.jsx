import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL;


const R = 6.5; // hexagon radius (fills the 40x40 canvas)
const H = (Math.sqrt(3) / 2) * R;
const ORANGE = "#F99D00";
const INK = "#111111";

// [q, row, filled]
const CELLS = [
    [0, 0, false],   // center (white)
    [0, -1, true],   // up
    [1, -1, true],   // upper right
    [1, 0, true],    // lower right
    [0, 1, true],    // down
    [-1, 1, true],   // lower left
    [-1, 0, false],  // upper left (white)
];

const hexPoints = (cx, cy) =>
    [
        [cx + R, cy],
        [cx + R / 2, cy + H],
        [cx - R / 2, cy + H],
        [cx - R, cy],
        [cx - R / 2, cy - H],
        [cx + R / 2, cy - H],
    ]
        .map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`)
        .join(" ");

function BrandMark({ size = 36 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
        >
            <g transform="rotate(14 20 20)">
                {CELLS.map(([q, row, filled]) => (
                    <polygon
                        key={`${q}-${row}`}
                        points={hexPoints(20 + 1.5 * R * q, 20 + 2 * H * (row + q / 2))}
                        fill={filled ? ORANGE : "#FFFFFF"}
                        stroke={INK}
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                    />
                ))}
            </g>
        </svg>
    );
}
export default function Register() {

    const [companyName, setCompanyName] = useState("");
    const [companyEmail, setCompanyEmail] = useState("");
    const [companyPhone, setCompanyPhone] = useState("");
    const [companyPassword, setCompanyPassword] = useState("");
    const [countryCode, setCountryCode] = useState("");

    const [accepted, setAccepted] = useState(false);

    const [errored, setErrored] = useState("");

    useEffect(()=>{
        document.title = 'swarm-Registration';
    },[])


    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (companyName.trim() === "" ||
            companyEmail.trim() === "" ||
            companyPhone.trim() === "" ||
            companyPassword.trim() === "") {
            setErrored("Enter valid information");
            return;
        }

            const company = {
                compName: companyName,
                compEmail: companyEmail,
                compPhone: countryCode + " " + companyPhone,
                compPassword: companyPassword,
            }
            const response = await fetch(`${API_URL}/register`, {
                method: "POST",
                body: JSON.stringify(company),
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include"
            })

            const data = await response.json();
            console.log(data.message);
            
            if (!response.ok) {
                setErrored(data.message || "Registration failed.");
            }else{
            setErrored("");
            setCompanyName("");
            setCompanyEmail("");
            setCompanyPhone("");
            setCompanyPassword("");  
            }

            if (data.success===true) {
                navigate("/");
            }
    }



    return (
        <main className='w-full flex justify-center'>
            {/* left  */}
            <div className='h-screen w-full lg:w-[40%] bg-[#07111d] flex flex-col justify-center items-center'>

                <p className='text-2xl uppercase font-black flex gap-4'>
                    <BrandMark />
                    swarm
                </p>
                <p className="por-display mb-8 text-sm text-white/55">
                    Create your company account
                </p>

                <form
                    onSubmit={handleSubmit}
                    className='flex w-full max-w-sm flex-col gap-4 px-3 lg:1'>


                    {/* company name  */}
                    <div>
                        <label
                            htmlFor="companyName"
                            className="por-mono mb-1.5 block pl-1 text-[10px] uppercase tracking-[0.22em] text-white/60"
                        >
                            Company name
                        </label>
                        <input
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            id='companyName'
                            type="text"
                            required
                            placeholder='Company name'
                            className='h-10 w-full bg-[#07111d] pl-5 rounded-3xl border border-white/10 outline-none
                         placeholder:text-gray-500/50 focus:border-[#0e003e] focus:bg-[#03070c]' />

                    </div>

                    {/* company email  */}
                    <div>
                        <label
                            htmlFor="email"
                            className="por-mono mb-1.5 block pl-1 text-[10px] uppercase tracking-[0.22em] text-white/60"
                        >
                            Company email
                        </label>
                        <input
                            value={companyEmail}
                            onChange={(e) => setCompanyEmail(e.target.value)}
                            required
                            type="email"
                            placeholder='Company email'
                            className='h-10 w-full bg-[#07111d] pl-5 pr-3 rounded-3xl border border-white/10 outline-none
                         placeholder:text-gray-500/50 focus:border-[#0e003e] focus:bg-[#03070c]' />

                    </div>

                    {/* company contact no */}
                    <div>
                        <label
                            htmlFor="number"
                            className="por-mono mb-1.5 block pl-1 text-[10px] uppercase tracking-[0.22em] text-white/60"
                        >
                            Company no.
                        </label>
                        <div className='flex'>
                            <select
                                value={countryCode}
                                onChange={(e) => setCountryCode(e.target.value)}
                                className='outline-none border border-white/10 bg-[#07111d] px-3 w-19 
                            rounded-3xl'>
                                <option value="+91">+91 🇮🇳</option>
                                <option value="+1">+1 🇺🇸</option>
                                <option value="+61">+61 🇦🇺</option>
                                <option value="+81">+81 🇯🇵</option>
                            </select>
                            <input
                                value={companyPhone}
                                onChange={(e) => setCompanyPhone(e.target.value.replace(/\D/g, ""))}
                                required
                                type='tel'
                                placeholder='Contact no.'
                                className='h-10 w-full bg-[#07111d] pl-5 rounded-3xl border border-white/10 outline-none
                         placeholder:text-gray-500/50 focus:border-[#0e003e] focus:bg-[#03070c]' />
                        </div>
                    </div>

                    {/* password  */}
                    <div>
                        <label
                            htmlFor="password"
                            className="por-mono mb-1.5 block pl-1 text-[10px] uppercase tracking-[0.22em] text-white/60"
                        >
                            Password
                        </label>
                        <input
                            value={companyPassword}
                            onChange={(e) => setCompanyPassword(e.target.value)}
                            type="text"
                            placeholder='Password'
                            className='h-10 w-full bg-[#07111d] pl-5 rounded-3xl border border-white/10 outline-none
                         placeholder:text-gray-500/50 focus:border-[#0e003e] focus:bg-[#03070c]' />

                    </div>

                    {/* terms&conditoin checker */}
                    <label className="mt-5 flex cursor-pointer items-start gap-2.5">

                        <input
                            type="checkbox"
                            checked={accepted}
                            onChange={(e) =>
                                setAccepted(e.target.checked)
                            }
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#B42335]"
                        />

                        <span className="por-display text-sm leading-4 text-white/80">
                            I agree to <Link className='font-semibold underline text-white'>Terms of Service </Link>
                            and <Link className='font-semibold underline text-white'>Privacy Policy</Link>
                        </span>

                    </label>

                    <button
                        type='submit'
                        disabled={!accepted}
                        className='h-12 w-full bg-[#051a35] pl-5 rounded-3xl border border-white/10 outline-none
                         placeholder:text-gray-500/50 hover:border-[#0e003e] hover:bg-[#03070c] disabled:opacity-40
                         disabled:cursor-not-allowed disabled:hover:bg-[#1d070d]'
                    >Register</button>
                    <div className=' text-center text-sm text-white/60'>
                        already have account.
                        <Link to='/login' className=' font-semibold text-white underline'> login</Link>
                    </div>
                </form>


            </div>
            {/* right */}
            <section
                aria-labelledby="hero-title"
                className="relative hidden overflow-hidden border-l-[3px] border-[#1a0766] bg-[#05080d] lg:block lg:w-[60%]"
            >
                {/* overlays */}
                <div aria-hidden="true" className="absolute inset-0 bg-black/55" />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-r from-[#07101b]/60 via-black/65 to-black/80"
                />

                <div className="relative z-10 flex h-full flex-col px-10 py-8 xl:px-14">
                    {/* logo */}
                    <p className="por-display text-[17px] font-extrabold tracking-[-0.04em] text-white">
                        Swarm
                    </p>

                    {/* hero */}
                    <div className="my-auto max-w-162.5">
                        <p className="por-mono mb-5 text-[11px] uppercase tracking-[0.32em] text-white/50">
                            Private document verification
                        </p>

                        <h1
                            id="hero-title"
                            className="por-display text-[clamp(3.3rem,5.3vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.075em]
                             text-white"
                        >
                            Verify the document.
                            <span className="block text-white/55">Not the person behind it.</span>
                        </h1>

                        <div aria-hidden="true" className="mt-7 h-px w-16 bg-[#1a0766]" />

                        <p className="por-display mt-6 max-w-120 text-[14px] leading-7 text-white/60">
                            Swarm confirms a document is genuine without storing a copy of it.
                            <br />
                            <span className="text-white/40">Verify. Confirm. Delete.</span>
                        </p>
                    </div>

                    {/* footer */}
                    <div className="flex items-center justify-end text-white/50">
                        <span className="por-mono text-[10px] uppercase tracking-[0.2em]">
                            No copies stored
                        </span>
                    </div>
                </div>
            </section>
        </main>
    )
}