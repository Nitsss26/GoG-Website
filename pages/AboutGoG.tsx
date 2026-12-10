import React from 'react';
import { motion } from 'framer-motion';
import LeadershipCard from '../components/LeadershipCard';
import { Quote, Linkedin, Circle, Sparkles, Award, Users, Target } from 'lucide-react';
import SEO from '../components/SEO';
import GreenEmbers from '../components/ui/GreenEmbers';
import GreenEmbers2 from '../components/ui/GreenEmbers2';
import { CyberHexagon, CyberSquare } from '../components/ui/CyberShapes';
import FounderImg from '../assets/images/founder.png';
import F1Img from '../assets/images/f1.png';
import F2Img from '../assets/images/f2.png';
import COOImg from '../COO.png';
import CTOImg from '../CTO.png';
import S1Img from '../assets/team/1st.jpg';
import S2Img from '../assets/team/2nd.jpg';
import S3Img from '../assets/team/3rd.jpg';
import RajImg from '../assets/team/raj-kumar-sahoo.jpg';
import VivekImg from '../assets/team/vivek-yadav.jpg';
import NiteshImg from '../assets/team/Nitesh.jpg';
import AyushImg from '../assets/team/ayush-chauhan.jpg';
import SachinImg from '../assets/team/sachin-kumar-gupta.png';
import AniketImg from '../assets/team/Aniket_Chouhan.png';
import AyushiPanwarImg from '../assets/team/Ayushi_Panwar.png';
import AkanchhaImg from '../Akanchha_Patel.jfif';
import AasthaImg from '../Aastha_Chourasiya.PNG';




// Partner Logos
import AdtU from '../assets/PartneredColleges/AdtU.svg';
import BGI from '../assets/PartneredColleges/BGI.svg';
import BU from '../assets/PartneredColleges/BU.svg';
import CUTM from '../assets/PartneredColleges/CUTM.svg';
import DY_Patil from '../assets/PartneredColleges/DY_Patil.svg';
import DonBosco from '../assets/PartneredColleges/DonBosco.svg';
import EICT_IITG from '../assets/PartneredColleges/EICT_IITG.svg';
import LNCTLogo from '../assets/PartneredColleges/LNCTLogo.svg';
import MGI from '../assets/PartneredColleges/MGI.svg';
import MGU from '../assets/PartneredColleges/MGU.svg';
import OrientalLogo from '../assets/PartneredColleges/Oriental Logo.svg';
import SAGE from '../assets/PartneredColleges/SAGE.svg';
import SGSU from '../assets/PartneredColleges/SGSU.svg';
import SGU from '../assets/PartneredColleges/SGU.svg';
import SIRT from '../assets/PartneredColleges/SIRT.svg';
import SIRTE from '../assets/PartneredColleges/SIRT-E.svg';
import SITM from '../assets/PartneredColleges/SITM.svg';
import TGI from '../assets/PartneredColleges/TGI.svg';
import WCU from '../assets/PartneredColleges/WCU.svg';

const AboutGoG: React.FC = () => {
    const leaders = [
        {
            image: FounderImg,
            name: "Mr. Chintan Vatsa Jha",
            role: "Chief Executive Officer",
            quote: "Our Vision Is To Empower Learners Across India By Building A Future-Ready Ecosystem That Blends Ancient Wisdom With Modern Technology. At Geeks of Gurukul, We Believe In Equipping You With Real-World Skills, Industry Exposure, And Mentorship That Truly Makes A Difference.",
            highlight: "Keep Exploring, Keep Building, And Let's Redefine Education Together.",
            badge: "Founder & CEO",
            linkedin: "https://www.linkedin.com/in/chintan-vatsa-jha-0a7496a8/"
        },
           
        {
            image: CTOImg,
            name: "Mr. Ajay Katana",
            role: "Chief Technology Officer",
            quote: " In Today's Rapidly Evolving Technological Landscape, It's Crucial To Stay Appropriately Skilled And Up-To-Date With Dynamic Market Trends. At Geeks Of Gurukul, We Pride GoG On Teaching Students The Latest, Most In-Demand Technologies, So That You Are Well-Prepared For Your Dream Job.",
            highlight: "Stay Innovative, Stay Determined, And Together, Let's Shape A Brighter Future.",
            badge: "Co-Founder & CTO",
            linkedin: "https://www.linkedin.com/in/ajay987/"
        },
     {
            image: COOImg,
            name: "Mr. Neeraj Sahu",
            role: "Chief Operating Officer",
            quote: " Our Vision Is To Create A Modern-Day Gurukul That Provides You With The Skills, Resources, And Opportunities To Excel. We Are Committed To Ensuring That You Have Access To Quality Education And The Tools Needed To Succeed In Today's Competitive World.",
            highlight: "Stay Curious, Stay Committed, And Together, Let's Achieve Greatness.",
            badge: "Co-Founder & COO",
            linkedin: "https://www.linkedin.com/in/neeraj-sahu-geeksofgurukul?utm_source=share_via&utm_content=profile&utm_medium=member_android"
        },
    ];



    return (
        <main className="relative min-h-screen bg-[#030303] overflow-hidden">
            {/* Background Effects */}
            <GreenEmbers />
            <SEO
                title="About GoG"
                description="Learn about Geeks of Gurukul's mission, vision, and leadership team. Meet the founders and visionaries driving innovation in education across India."
                keywords="about geeks of gurukul, GoG leadership, founders, education platform India"
                canonical="/about-gog"
            />

            {/* ===== Unified About Section ===== */}
            <section className="relative pt-32 pb-24 px-6 overflow-hidden">
                {/* Background Grid - Spans entire section */}
                <div className="absolute top-0 inset-x-0 h-[550px] bg-[linear-gradient(to_right,#34D56225_1px,transparent_1px),linear-gradient(to_bottom,#34D56225_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

                {/* Halogen Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#34D562]/20 blur-[150px] rounded-full pointer-events-none" />

                {/* Extra Embers */}
                <GreenEmbers2 density={3} className="absolute inset-0 z-[5]" />

                <div className="container mx-auto max-w-[1400px] relative z-10">
                    {/* Header Content */}
                    <div className="text-center max-w-5xl mx-auto mb-20">
                        {/* <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="inline-block mb-6 px-6 py-2 rounded-full border border-[#34D562]/30 bg-[#34D562]/10 backdrop-blur-md shadow-[0_0_20px_rgba(52,213,98,0.3)]"
                        >
                            <span className="text-[#34D562] font-mono tracking-widest uppercase text-sm font-bold flex items-center gap-2">
                                <Users size={16} />
                                About GoG
                            </span>
                        </motion.div> */}

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 tracking-tight drop-shadow-[0_0_15px_rgba(52,213,98,0.3)]"
                        >
                            About <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D562] via-[#28a74b] to-[#34D562]">Geeks of Gurukul</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed -mb-6"
                        >
                            Empowering individuals with industry-relevant skills and personalized mentorship
                        </motion.p>
                    </div>

                    {/* Content Blocks */}
                    <div className="space-y-24">
                        {/* First Block - Image Left, Text Right */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="flex flex-col lg:flex-row gap-12 items-center"
                        >
                            <div className="lg:w-4/12 relative group">
                                <div className="absolute -inset-4 bg-gradient-to-r from-[#34D562]/20 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                <div className="relative rounded-3xl overflow-hidden border-2 border-white/10 group-hover:border-[#34D562]/50 transition-all duration-500">
                                    <img
                                        src={S1Img}
                                        alt="Team at Geeks of Gurukul"
                                        className="w-full h-[300px] md:h-[350px] lg:h-[350px] object-cover object-center transform group-hover:scale-105 transition-all duration-700 filter grayscale group-hover:grayscale-0"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                                </div>
                            </div>
                            <div className="lg:w-8/12 space-y-6 pl-8">
                                <div className="h-1 w-20 bg-gradient-to-r from-[#34D562] to-transparent rounded-full" />
                                <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-4xl">
                                    In the current <span className="text-[#34D562] font-semibold">educational landscape</span>, students from <span className="text-[#34D562] font-semibold">tier 2 and tier 3 cities</span> often face significant disadvantages in terms of skill development and educational resources. The <br /> major edtech companies, despite their substantial funding, predominantly cater to tier 1 <br /> cities, leaving a significant portion of India's population underserved.
                                </p>
                                <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-4xl">
                                    Recognizing this gap, we founded <span className="text-[#34D562] font-semibold whitespace-nowrap">Geeks of Gurukul</span> with the primary mission of <span className="text-[#34D562] font-semibold whitespace-nowrap">Empowering Bharat</span>, focusing specifically on these underrepresented regions.
                                </p>
                            </div>
                        </motion.div>

                        {/* Second Block - Text Left, Image Right */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="flex flex-col-reverse lg:flex-row gap-12 items-center"
                        >
                            <div className="lg:w-8/12 space-y-6">
                                <div className="h-1 w-20 bg-gradient-to-r from-[#34D562] to-transparent rounded-full" />
                                <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                                    At <span className="text-[#34D562] font-semibold">Geeks of Gurukul</span>, we believe in the philosophy of <span className="text-[#34D562] font-semibold">"Work Hard, Party Harder"</span>. Our team of passionate IITians knows that building the future of education requires not just dedication, but also a vibrant culture of celebration and joy.
                                </p>
                                <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                                    From intense brainstorming sessions to unforgettable parties, we bond over shared successes and create memories that last forever. We are not just colleagues; we are a <span className="text-[#34D562] font-semibold">Family</span> that celebrates every milestone together, fueling our drive to innovate.
                                </p>
                            </div>
                            <div className="lg:w-4/12 relative group">
                                <div className="absolute -inset-4 bg-gradient-to-r from-[#34D562]/20 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                <div className="relative rounded-3xl overflow-hidden border-2 border-white/10 group-hover:border-[#34D562]/50 transition-all duration-500">
                                    <img
                                        src={S3Img}
                                        alt="Team at Geeks of Gurukul"
                                        className="w-full h-[300px] md:h-[350px] lg:h-[350px] object-cover object-center transform group-hover:scale-105 transition-all duration-700 filter grayscale group-hover:grayscale-0"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                                </div>
                            </div>
                        </motion.div>


                        {/* <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="flex flex-col-reverse lg:flex-row-reverse gap-12 items-center"
                        >
                            <div className="lg:w-8/12 space-y-6">
                                <div className="h-1 w-20 bg-gradient-to-r from-[#34D562] to-transparent rounded-full" />
                                <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                                    Our philosophy is rooted in the concept of the <span className="text-[#34D562] font-semibold">MODERN AGE GURUKUL</span>. This signifies our commitment to reviving the Ancient Indian Educational System, which emphasized Project-Based Learning and practical knowledge system.
                                </p>
                                <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                                    By adopting these time-tested, <span className="text-[#34D562] font-semibold">Practical Learning Techniques</span>, Geeks of Gurukul aims to provide students with the skills and knowledge that are not only relevant but also essential for <span className="text-[#34D562] font-semibold">Real-World Applications</span>.
                                </p>
                            </div>
                            <div className="lg:w-4/12 relative group">
                                <div className="absolute -inset-4 bg-gradient-to-l from-[#34D562]/20 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                <div className="relative rounded-3xl overflow-hidden border-2 border-white/10 group-hover:border-[#34D562]/50 transition-all duration-500">
                                    <img
                                        src={S2Img}
                                        alt="Modern Age Gurukul"
                                        className="w-full h-[300px] md:h-[350px] lg:h-[350px] object-cover object-center transform group-hover:scale-105 transition-all duration-700 filter grayscale group-hover:grayscale-0"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                                </div>
                            </div>

                        </motion.div> */}
                    </div>
                </div>
            </section >

            {/* ===== Message From The Guiding Team ===== */}
            < div className="relative py-20 px-6 overflow-hidden" >
                {/* Background Grid */}
                < div className="absolute inset-0 bg-[linear-gradient(to_right,#34D56225_1px,transparent_1px),linear-gradient(to_bottom,#34D56225_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] pointer-events-none" />

                {/* Halogen Glow */}
                < div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#34D562]/15 blur-[150px] rounded-full pointer-events-none" />

                <div className="container mx-auto relative z-10 text-center max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="inline-block mb-6 px-6 py-2 rounded-full border border-[#34D562]/30 bg-[#34D562]/10 backdrop-blur-md shadow-[0_0_20px_rgba(52,213,98,0.3)]"
                    >
                        <span className="text-[#34D562] font-mono tracking-widest uppercase text-sm font-bold flex items-center gap-2">
                            <Users size={16} />
                            Pathfinders
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight drop-shadow-[0_0_15px_rgba(52,213,98,0.3)]"
                    >
                        Message From The <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D562] via-[#28a74b] to-[#34D562]">Guiding Team</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
                    >
                        Meet the visionaries driving innovation and excellence at Geeks of Gurukul.
                    </motion.p>
                </div>
            </div >

            {/* Leadership Cards */}
            < div className="container mx-auto px-6 pb-32 relative z-10" >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full max-w-[1600px] mx-auto">
                    {leaders.map((leader, index) => (
                        <LeadershipCard key={index} {...leader} index={index} />
                    ))}
                </div>


                {/* --- Management Team --- */}
                <div className="mt-32 mb-32">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 mb-6 px-6 py-2 rounded-full border border-[#34D562]/30 bg-[#34D562]/10">
                            <Sparkles size={18} className="text-[#34D562]" />
                            <span className="text-[#34D562] font-mono tracking-widest uppercase text-sm font-bold">Our Pillars</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Management <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D562] to-[#28a74b]">Team</span></h2>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6 max-w-[1600px] mx-auto px-4">
                        {/* Raj Kumar Sahoo */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="flex flex-col items-center justify-between text-center group bg-[#0F1310]/100 backdrop-blur-xl p-5 xl:p-6 rounded-3xl border border-[#34D562]/30 hover:border-[#34D562]/60 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:shadow-[0_0_30px_rgba(52,213,98,0.2)]"
                        >
                            <div className="flex flex-col items-center w-full">
                                <div className="relative w-44 h-44 sm:w-48 sm:h-48 xl:w-56 xl:h-56 mb-6 rounded-full overflow-hidden border-4 border-[#34D562] transition-all duration-500 shadow-[0_0_20px_rgba(52,213,98,0.2)]">
                                    <div className="absolute inset-0 bg-[#34D562]/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay" />
                                    <img src={RajImg} alt="Raj Kumar Sahoo" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
                                </div>
                                <h3 className="text-base md:text-lg xl:text-xl font-bold text-white mb-2 whitespace-nowrap">Mr. Raj Kumar Sahoo</h3>
                                <p className="text-[#34D562] font-mono text-xs xl:text-sm mb-4 uppercase tracking-wider font-semibold">Associate Director Business & Operations</p>
                                <div className="relative max-w-sm px-2">
                                    <Quote className="absolute -top-3 -left-2 text-[#34D562]/20 w-5 h-5" />
                                    <p className="text-gray-400 italic relative z-10 text-xs sm:text-sm leading-relaxed min-h-[54px] flex items-center justify-center">"Driving growth through efficient operations and strategic partnerships."</p>
                                </div>
                            </div>
                            <a href="https://www.linkedin.com/in/raj-kumar-sahoo-b04688130/" target="_blank" rel="noopener noreferrer" className="mt-6 p-2 bg-[#34D562] hover:bg-[#28a74b] rounded-lg text-black transition-colors duration-300 shadow-lg">
                                <Linkedin size={20} />
                            </a>
                        </motion.div>

                        {/* Vivek Yadav */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-col items-center justify-between text-center group bg-[#0F1310]/100 backdrop-blur-xl p-5 xl:p-6 rounded-3xl border border-[#34D562]/30 hover:border-[#34D562]/60 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:shadow-[0_0_30px_rgba(52,213,98,0.2)]"
                        >
                            <div className="flex flex-col items-center w-full">
                                <div className="relative w-44 h-44 sm:w-48 sm:h-48 xl:w-56 xl:h-56 mb-6 rounded-full overflow-hidden border-4 border-[#34D562] transition-all duration-500 shadow-[0_0_20px_rgba(52,213,98,0.2)]">
                                    <div className="absolute inset-0 bg-[#34D562]/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay" />
                                    <img src={VivekImg} alt="Mr Vivek Yadav" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
                                </div>
                                <h3 className="text-base md:text-lg xl:text-xl font-bold text-white mb-2 whitespace-nowrap">Mr. Vivek Yadav</h3>
                                <p className="text-[#34D562] font-mono text-xs xl:text-sm mb-4 uppercase tracking-wider font-semibold">HR Admin & Finance Head</p>
                                <div className="relative max-w-sm px-2">
                                    <Quote className="absolute -top-3 -left-2 text-[#34D562]/20 w-5 h-5" />
                                    <p className="text-gray-400 italic relative z-10 text-xs sm:text-sm leading-relaxed min-h-[54px] flex items-center justify-center">"Building a culture of excellence and inclusivity for our team and students."</p>
                                </div>
                            </div>
                            <a href="https://www.linkedin.com/in/vivek-yadav-b6aa0b298/" target="_blank" rel="noopener noreferrer" className="mt-6 p-2 bg-[#34D562] hover:bg-[#28a74b] rounded-lg text-black transition-colors duration-300 shadow-lg">
                                <Linkedin size={20} />
                            </a>
                        </motion.div>

                        {/* Nitesh - Technical Lead */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="flex flex-col items-center justify-between text-center group bg-[#0F1310]/100 backdrop-blur-xl p-5 xl:p-6 rounded-3xl border border-[#34D562]/30 hover:border-[#34D562]/60 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:shadow-[0_0_30px_rgba(52,213,98,0.2)]"
                        >
                            <div className="flex flex-col items-center w-full">
                                <div className="relative w-44 h-44 sm:w-48 sm:h-48 xl:w-56 xl:h-56 mb-6 rounded-full overflow-hidden border-4 border-[#34D562] transition-all duration-500 shadow-[0_0_20px_rgba(52,213,98,0.2)]">
                                    <div className="absolute inset-0 bg-[#34D562]/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay" />
                                    <img src={NiteshImg} alt="Mr. Nitesh" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
                                </div>
                                <h3 className="text-base md:text-lg xl:text-xl font-bold text-white mb-2 whitespace-nowrap">Mr. Nitesh</h3>
                                <p className="text-[#34D562] font-mono text-xs xl:text-sm mb-4 uppercase tracking-wider font-semibold">Technology & Marketing Head</p>
                                <div className="relative max-w-sm px-2">
                                    <Quote className="absolute -top-3 -left-2 text-[#34D562]/20 w-5 h-5" />
                                    <p className="text-gray-400 italic relative z-10 text-xs sm:text-sm leading-relaxed min-h-[54px] flex items-center justify-center">"Building products to empower students and drive the growth of Bharat."</p>
                                </div>
                            </div>
                            <a href="https://www.linkedin.com/in/nitesh-shr-304539281/" target="_blank" rel="noopener noreferrer" className="mt-6 p-2 bg-[#34D562] hover:bg-[#28a74b] rounded-lg text-black transition-colors duration-300 shadow-lg">
                                <Linkedin size={20} />
                            </a>
                        </motion.div>

                        {/* Akanchha Patel */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="flex flex-col items-center justify-between text-center group bg-[#0F1310]/100 backdrop-blur-xl p-5 xl:p-6 rounded-3xl border border-[#34D562]/30 hover:border-[#34D562]/60 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:shadow-[0_0_30px_rgba(52,213,98,0.2)]"
                        >
                            <div className="flex flex-col items-center w-full">
                                <div className="relative w-44 h-44 sm:w-48 sm:h-48 xl:w-56 xl:h-56 mb-6 rounded-full overflow-hidden border-4 border-[#34D562] transition-all duration-500 shadow-[0_0_20px_rgba(52,213,98,0.2)]">
                                    <div className="absolute inset-0 bg-[#34D562]/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay" />
                                    <img src={AkanchhaImg} alt="Akanchha Patel" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
                                </div>
                                <h3 className="text-base md:text-lg xl:text-xl font-bold text-white mb-2 whitespace-nowrap">Ms. Akanchha Patel</h3>
                                <p className="text-[#34D562] font-mono text-xs xl:text-sm mb-4 uppercase tracking-wider font-semibold">Placement & Internship Head</p>
                                <div className="relative max-w-sm px-2">
                                    <Quote className="absolute -top-3 -left-2 text-[#34D562]/20 w-5 h-5" />
                                    <p className="text-gray-400 italic relative z-10 text-xs sm:text-sm leading-relaxed min-h-[54px] flex items-center justify-center">"Connecting talented students with meaningful career opportunities and empowering their journey."</p>
                                </div>
                            </div>
                            <a href="https://www.linkedin.com/in/akanchha-patel-80604695?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="mt-6 p-2 bg-[#34D562] hover:bg-[#28a74b] rounded-lg text-black transition-colors duration-300 shadow-lg">
                                <Linkedin size={20} />
                            </a>
                        </motion.div>
                    </div>
                </div>

                {/* --- Leadership Team --- */}
                <div className="-mb-12">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 mb-6 px-6 py-2 rounded-full border border-[#34D562]/30 bg-[#34D562]/10">
                            <Award size={18} className="text-[#34D562]" />
                            <span className="text-[#34D562] font-mono tracking-widest uppercase text-sm font-bold">Academic Leaders</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Leadership <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D562] to-[#28a74b]">Team</span></h2>
                    </motion.div>

                    {/* Row 1: 3 Heads of Institute */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-8 max-w-7xl mx-auto px-4">
                        {/* Ayush Chauhan */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="flex flex-col items-center justify-between text-center group bg-[#0F1310]/100 backdrop-blur-xl p-5 xl:p-6 rounded-3xl border border-[#34D562]/30 hover:border-[#34D562]/60 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:shadow-[0_0_30px_rgba(52,213,98,0.2)]"
                        >
                            <div className="flex flex-col items-center w-full">
                                <div className="relative w-44 h-44 sm:w-48 sm:h-48 xl:w-56 xl:h-56 mb-6 rounded-full overflow-hidden border-4 border-[#34D562] transition-all duration-500 shadow-[0_0_20px_rgba(52,213,98,0.2)]">
                                    <div className="absolute inset-0 bg-[#34D562]/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay" />
                                    <img src={AyushImg} alt="Ayush Chauhan" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
                                </div>
                                <h3 className="text-base md:text-lg xl:text-xl font-bold text-white mb-2 whitespace-nowrap">Mr. Ayush Chauhan</h3>
                                <p className="text-[#34D562] font-mono text-xs xl:text-sm mb-4 uppercase tracking-wider font-semibold">Head of Institute</p>
                                <div className="relative max-w-sm px-2">
                                    <Quote className="absolute -top-3 -left-2 text-[#34D562]/20 w-5 h-5" />
                                    <p className="text-gray-400 italic relative z-10 text-xs sm:text-sm leading-relaxed min-h-[54px] flex items-center justify-center">"Driving operational excellence and empowering our educators to deliver their best."</p>
                                </div>
                            </div>
                            <a href="https://www.linkedin.com/in/ayush-chouhan-8b68a2287/" target="_blank" rel="noopener noreferrer" className="mt-6 p-2 bg-[#34D562] hover:bg-[#28a74b] rounded-lg text-black transition-colors duration-300 shadow-lg">
                                <Linkedin size={20} />
                            </a>
                        </motion.div>

                        {/* Sachin Kumar Gupta */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-col items-center justify-between text-center group bg-[#0F1310]/100 backdrop-blur-xl p-5 xl:p-6 rounded-3xl border border-[#34D562]/30 hover:border-[#34D562]/60 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:shadow-[0_0_30px_rgba(52,213,98,0.2)]"
                        >
                            <div className="flex flex-col items-center w-full">
                                <div className="relative w-44 h-44 sm:w-48 sm:h-48 xl:w-56 xl:h-56 mb-6 rounded-full overflow-hidden border-4 border-[#34D562] transition-all duration-500 shadow-[0_0_20px_rgba(52,213,98,0.2)]">
                                    <div className="absolute inset-0 bg-[#34D562]/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay" />
                                    <img src={SachinImg} alt="Sachin Kumar Gupta" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
                                </div>
                                <h3 className="text-base md:text-lg xl:text-xl font-bold text-white mb-2 whitespace-nowrap">Mr. Sachin Kumar Gupta</h3>
                                <p className="text-[#34D562] font-mono text-xs xl:text-sm mb-4 uppercase tracking-wider font-semibold">Head of Institute</p>
                                <div className="relative max-w-sm px-2">
                                    <Quote className="absolute -top-3 -left-2 text-[#34D562]/20 w-5 h-5" />
                                    <p className="text-gray-400 italic relative z-10 text-xs sm:text-sm leading-relaxed min-h-[54px] flex items-center justify-center">"Ensuring seamless institute operations and fostering a collaborative academic environment."</p>
                                </div>
                            </div>
                            <a href="https://www.linkedin.com/in/sachin-kumar-gupta-12bbb427a/" target="_blank" rel="noopener noreferrer" className="mt-6 p-2 bg-[#34D562] hover:bg-[#28a74b] rounded-lg text-black transition-colors duration-300 shadow-lg">
                                <Linkedin size={20} />
                            </a>
                        </motion.div>

                        {/* Aniket Chouhan */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="flex flex-col items-center justify-between text-center group bg-[#0F1310]/100 backdrop-blur-xl p-5 xl:p-6 rounded-3xl border border-[#34D562]/30 hover:border-[#34D562]/60 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:shadow-[0_0_30px_rgba(52,213,98,0.2)]"
                        >
                            <div className="flex flex-col items-center w-full">
                                <div className="relative w-44 h-44 sm:w-48 sm:h-48 xl:w-56 xl:h-56 mb-6 rounded-full overflow-hidden border-4 border-[#34D562] transition-all duration-500 shadow-[0_0_20px_rgba(52,213,98,0.2)]">
                                    <div className="absolute inset-0 bg-[#34D562]/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay" />
                                    <img src={AniketImg} alt="Aniket Chouhan" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
                                </div>
                                <h3 className="text-base md:text-lg xl:text-xl font-bold text-white mb-2 whitespace-nowrap">Mr. Aniket Chouhan</h3>
                                <p className="text-[#34D562] font-mono text-xs xl:text-sm mb-4 uppercase tracking-wider font-semibold">Head of Institute</p>
                                <div className="relative max-w-sm px-2">
                                    <Quote className="absolute -top-3 -left-2 text-[#34D562]/20 w-5 h-5" />
                                    <p className="text-gray-400 italic relative z-10 text-xs sm:text-sm leading-relaxed min-h-[54px] flex items-center justify-center">"Leading institute operations with strategic vision, student mentorship, and academic excellence."</p>
                                </div>
                            </div>
                            <a href="https://www.linkedin.com/in/aniketchouhan?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="mt-6 p-2 bg-[#34D562] hover:bg-[#28a74b] rounded-lg text-black transition-colors duration-300 shadow-lg">
                                <Linkedin size={20} />
                            </a>
                        </motion.div>
                    </div>

                    {/* Row 2: Curriculum Lead & HR Executive (symmetrically centered) */}
                    <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 xl:gap-8 max-w-7xl mx-auto px-4 mt-6 xl:mt-8">
                        {/* Ayushi Panwar */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="w-full md:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-4rem)/3)] flex flex-col items-center justify-between text-center group bg-[#0F1310]/100 backdrop-blur-xl p-5 xl:p-6 rounded-3xl border border-[#34D562]/30 hover:border-[#34D562]/60 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:shadow-[0_0_30px_rgba(52,213,98,0.2)]"
                        >
                            <div className="flex flex-col items-center w-full">
                                <div className="relative w-44 h-44 sm:w-48 sm:h-48 xl:w-56 xl:h-56 mb-6 rounded-full overflow-hidden border-4 border-[#34D562] transition-all duration-500 shadow-[0_0_20px_rgba(52,213,98,0.2)]">
                                    <div className="absolute inset-0 bg-[#34D562]/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay" />
                                    <img src={AyushiPanwarImg} alt="Ayushi Panwar" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
                                </div>
                                <h3 className="text-base md:text-lg xl:text-xl font-bold text-white mb-2 whitespace-nowrap">Ms. Ayushi Panwar</h3>
                                <p className="text-[#34D562] font-mono text-xs xl:text-sm mb-4 uppercase tracking-wider font-semibold">Curriculum Lead</p>
                                <div className="relative max-w-sm px-2">
                                    <Quote className="absolute -top-3 -left-2 text-[#34D562]/20 w-5 h-5" />
                                    <p className="text-gray-400 italic relative z-10 text-xs sm:text-sm leading-relaxed min-h-[54px] flex items-center justify-center">"Designing industry-aligned curricula to empower educators and inspire future tech leaders."</p>
                                </div>
                            </div>
                            <a href="https://www.linkedin.com/in/ayushi-panwar-765942262?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="mt-6 p-2 bg-[#34D562] hover:bg-[#28a74b] rounded-lg text-black transition-colors duration-300 shadow-lg">
                                <Linkedin size={20} />
                            </a>
                        </motion.div>

                        {/* Aastha Chourasiya */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="w-full md:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-4rem)/3)] flex flex-col items-center justify-between text-center group bg-[#0F1310]/100 backdrop-blur-xl p-5 xl:p-6 rounded-3xl border border-[#34D562]/30 hover:border-[#34D562]/60 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:shadow-[0_0_30px_rgba(52,213,98,0.2)]"
                        >
                            <div className="flex flex-col items-center w-full">
                                <div className="relative w-44 h-44 sm:w-48 sm:h-48 xl:w-56 xl:h-56 mb-6 rounded-full overflow-hidden border-4 border-[#34D562] transition-all duration-500 shadow-[0_0_20px_rgba(52,213,98,0.2)]">
                                    <div className="absolute inset-0 bg-[#34D562]/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay" />
                                    <img src={AasthaImg} alt="Aastha Chourasiya" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
                                </div>
                                <h3 className="text-base md:text-lg xl:text-xl font-bold text-white mb-2 whitespace-nowrap">Ms. Aastha Chourasiya</h3>
                                <p className="text-[#34D562] font-mono text-xs xl:text-sm mb-4 uppercase tracking-wider font-semibold">HR Executive</p>
                                <div className="relative max-w-sm px-2">
                                    <Quote className="absolute -top-3 -left-2 text-[#34D562]/20 w-5 h-5" />
                                    <p className="text-gray-400 italic relative z-10 text-xs sm:text-sm leading-relaxed min-h-[54px] flex items-center justify-center">"Fostering a supportive, people-first workplace culture and empowering talent to thrive."</p>
                                </div>
                            </div>
                            <a href="https://www.linkedin.com/in/aastha-chourasiya-623005264?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="mt-6 p-2 bg-[#34D562] hover:bg-[#28a74b] rounded-lg text-black transition-colors duration-300 shadow-lg">
                                <Linkedin size={20} />
                            </a>
                        </motion.div>
                    </div>
                </div>

            </div >

            {/* Community CTA Section */}
            < section className="py-24 relative overflow-hidden" >
                <div className="absolute inset-0 bg-[#34D562]/5" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#34D56210_1px,transparent_1px),linear-gradient(to_bottom,#34D56210_1px,transparent_1px)] bg-[size:4rem_4rem]" />

                <div className="container mx-auto px-6 max-w-[1600px] relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white">
                            Be Amongst Our 15,000+ <span className="text-[#34D562]">Gurukulites!</span>
                        </h2>
                        <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            Explore Boundless Learning Together – Join Our Community Of 15,000+ Gurukulites And Embrace A Journey Of Collective Knowledge And Growth!
                        </p>
                        <motion.a
                            href="https://chat.whatsapp.com/FMhZXhaKZrY96vbBGUEU6c"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block mt-8 px-12 py-5 bg-[#34D562] text-black font-bold text-xl rounded-full hover:shadow-[0_0_50px_rgba(52,213,98,0.5)] transition-all duration-300"
                        >
                            Join Our Community
                        </motion.a>
                    </motion.div>
                </div>
            </section >

            {/* Partnered Institutes Section */}
            < section className="py-24 px-6 relative overflow-hidden" >
                {/* Background Glow */}
                < div className="absolute -left-40 top-1/2 -translate-y-1/2 w-[600px] h-[700px] bg-[#34D562]/10 rounded-full blur-[150px]" />

                <div className="container mx-auto max-w-[1600px]">
                    {/* Title */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-wide">
                            <span className="border-b-4 border-[#34D562]/50 pb-2">PARTNERS</span>
                        </h2>

                        {/* Badge */}
                        <div className="inline-block px-8 py-3 border-2 border-white/30 rounded-full">
                            <span className="text-white font-bold tracking-widest uppercase text-sm">Partnered Institutes</span>
                        </div>
                    </motion.div>

                    {/* Logo Grid - Staggered Honeycomb Layout */}
                    {/* --- Mobile/Tablet Layout (Symmetrical Grid) --- */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="lg:hidden bg-[#0A0A0A]/50 backdrop-blur-sm border border-white/10 rounded-3xl p-6"
                    >
                        <div className="flex flex-wrap justify-center gap-6">
                            {[
                                AdtU, BGI, BU, CUTM, DY_Patil, EICT_IITG, DonBosco,
                                LNCTLogo, MGI, MGU, OrientalLogo, SAGE, SGSU,
                                SGU, SIRT, SIRTE, SITM, TGI, WCU
                            ].map((logo, i) => (
                                <motion.div
                                    key={`mobile-${i}`}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.02 }}
                                    whileHover={{ scale: 1.1 }}
                                    className="flex items-center justify-center w-[calc(50%-1rem)] md:w-[calc(33.33%-1.5rem)] h-24"
                                >
                                    <img src={logo} alt="Partner Institute" className="w-full h-full object-contain" />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* --- Laptop/Desktop Layout (Staggered Honeycomb) --- */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="hidden lg:block bg-[#0A0A0A]/50 backdrop-blur-sm border border-white/10 rounded-3xl p-10"
                    >
                        {/* Row 1 - 7 items (Spread) */}
                        <div className="flex justify-between gap-6 mb-10">
                            {[AdtU, BGI, BU, CUTM, DY_Patil, EICT_IITG, DonBosco].map((logo, i) => (
                                <motion.div
                                    key={`d-row1-${i}`}
                                    whileHover={{ scale: 1.15, y: -5 }}
                                    className="flex items-center justify-center w-52 h-28 cursor-pointer transition-all duration-300"
                                >
                                    <img src={logo} alt="Partner" className="w-full h-full object-contain" />
                                </motion.div>
                            ))}
                        </div>

                        {/* Row 2 - 6 items (Centered/Indented) */}
                        <div className="flex justify-center gap-20 mb-10 px-12">
                            {[LNCTLogo, MGI, MGU, OrientalLogo, SAGE, SGSU].map((logo, i) => (
                                <motion.div
                                    key={`d-row2-${i}`}
                                    whileHover={{ scale: 1.15, y: -5 }}
                                    className="flex items-center justify-center w-52 h-28 cursor-pointer transition-all duration-300"
                                >
                                    <img src={logo} alt="Partner" className="w-full h-full object-contain" />
                                </motion.div>
                            ))}
                        </div>

                        {/* Row 3 - 6 items (Spread) */}
                        <div className="flex justify-between gap-6 px-8">
                            {[SGU, SIRT, SIRTE, SITM, TGI, WCU].map((logo, i) => (
                                <motion.div
                                    key={`d-row3-${i}`}
                                    whileHover={{ scale: 1.15, y: -5 }}
                                    className="flex items-center justify-center w-52 h-28 cursor-pointer transition-all duration-300"
                                >
                                    <img src={logo} alt="Partner" className="w-full h-full object-contain" />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section >
        </main >
    );
};

interface LeadershipCardProps {
    image: string;
    name: string;
    role: string;
    quote: string;
    highlight: string;
    badge: string;
    linkedin: string;
    index: number;
}

const LeadershipCard_Old: React.FC<LeadershipCardProps> = ({ image, name, role, quote, highlight, badge, linkedin, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="flex flex-col h-full bg-[#0A0A0A]/50 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:border-[#34D562]/40 transition-all duration-500 group"
        >
            {/* Image Section */}
            <div className="relative w-full aspect-[4/5] overflow-hidden">
                {/* Badge */}
                <div className="absolute top-4 left-4 z-20 bg-[#34D562] text-black px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-[0_0_20px_rgba(52,213,98,0.5)]">
                    {badge}
                </div>

                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
                />

                {/* Bottom Info Overlay (Name/Role on Image) */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 bg-gradient-to-t from-black to-transparent pt-20">
                    <div className="flex items-end justify-between gap-4">
                        <div>
                            <h3 className="text-2xl font-display font-bold text-white mb-1 group-hover:text-[#34D562] transition-colors">{name}</h3>
                            <p className="text-sm text-gray-300 font-mono tracking-wide bg-black/50 backdrop-blur-md inline-block px-3 py-1 rounded-lg border border-white/10">{role}</p>
                        </div>
                        <a
                            href={linkedin}
                            className="p-3 bg-[#34D562] hover:bg-[#28a74b] rounded-lg text-black transition-colors duration-300 shadow-lg"
                        >
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-8 flex flex-col flex-grow justify-between space-y-6 relative overflow-hidden">
                {/* Background Decor */}
                <div className="absolute -right-12 -top-12 opacity-5 pointer-events-none">
                    <Quote className="text-[#34D562] w-48 h-48 rotate-180" />
                </div>

                {/* Quote Text */}
                <div className="relative z-10">
                    <Quote className="text-[#34D562]/40 w-10 h-10 mb-4" />
                    <p className="text-gray-300 italic leading-relaxed text-lg">
                        {quote}
                    </p>
                </div>

                {/* Highlight */}
                <div className="mt-auto pt-6 border-t border-white/10">
                    <div className="flex items-start gap-3 bg-[#34D562]/5 border border-[#34D562]/20 rounded-xl p-4 group-hover:bg-[#34D562]/10 transition-colors">
                        <Sparkles className="text-[#34D562] mt-1 flex-shrink-0" size={18} />
                        <p className="text-[#34D562] font-medium leading-normal text-sm md:text-xs">
                            {highlight}
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default AboutGoG;

// import React, { useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { Quote, Sparkles, Target, Users, Heart } from 'lucide-react';
// import GreenEmbers from '../components/ui/GreenEmbers';
// import Marquee from 'react-fast-marquee';

// // Images
// import FounderImg from '../assets/images/founder.png';
// import F1Img from '../assets/images/f1.png';
// import F2Img from '../assets/images/f2.png';

// // Import newly moved team images
// import S3Img from '../assets/images/team/3rd.jpg'; // Group party image
// import Img1 from '../assets/images/team/1st.jpg';
// import Img2 from '../assets/images/team/2nd.jpg';
// import RajImg from '../assets/images/team/raj-kumar-sahoo.jpg';
// import VivekImg from '../assets/images/team/vivek-yadav.jpg';
// import AyushImg from '../assets/images/team/ayush-chauhan.jpg';
// import SachinImg from '../assets/images/team/sachin-kumar-gupta.jpg';
// import VipulImg from '../assets/images/team/vipul-parmar.png';

// // Partner Logos
// import AdtU from '../assets/PartneredColleges/AdtU.svg';
// import CU from '../assets/PartneredColleges/CU.png';
// import Galgotias from '../assets/PartneredColleges/Galgotias.png';
// import GLBajaj from '../assets/PartneredColleges/GLBajaj.png';
// import HBTU from '../assets/PartneredColleges/HBTU.png';
// import IEM from '../assets/PartneredColleges/IEM.png';
// import IPEC from '../assets/PartneredColleges/IPEC.png';
// import IIMT from '../assets/PartneredColleges/IIMT.png';
// import ITS from '../assets/PartneredColleges/ITS.png';
// import JEC from '../assets/PartneredColleges/JEC.png';
// import JECRC from '../assets/PartneredColleges/JECRC.png';
// import JECC from '../assets/PartneredColleges/JECC.png';
// import KIET from '../assets/PartneredColleges/KIET.png';
// import LPU from '../assets/PartneredColleges/LPU.png';
// import NIET from '../assets/PartneredColleges/NIET.png';
// import Parul from '../assets/PartneredColleges/Parul.png';
// import PU from '../assets/PartneredColleges/PU.png';
// import RKGIT from '../assets/PartneredColleges/RKGIT.png';
// import Sharda from '../assets/PartneredColleges/Sharda.png';
// import Technocrats from '../assets/PartneredColleges/Technocrats.png';


// const AboutGoG = () => {
//     useEffect(() => {
//         window.scrollTo(0, 0);
//     }, []);

//     const partners = [
//         { name: "AdtU", logo: AdtU },
//         { name: "Chandigarh University", logo: CU },
//         { name: "Galgotias University", logo: Galgotias },
//         { name: "GL Bajaj", logo: GLBajaj },
//         { name: "HBTU", logo: HBTU },
//         { name: "IEM", logo: IEM },
//         { name: "IPEC", logo: IPEC },
//         { name: "IIMT", logo: IIMT },
//         { name: "ITS", logo: ITS },
//         { name: "JEC", logo: JEC },
//         { name: "JECRC", logo: JECRC },
//         { name: "JECC", logo: JECC },
//         { name: "KIET", logo: KIET },
//         { name: "LPU", logo: LPU },
//         { name: "NIET", logo: NIET },
//         { name: "Parul University", logo: Parul },
//         { name: "Poornima University", logo: PU },
//         { name: "RKGIT", logo: RKGIT },
//         { name: "Sharda University", logo: Sharda },
//         { name: "Technocrats Group", logo: Technocrats },
//     ];

//     return (
//         <div className="min-h-screen bg-[#030303] text-white relative overflow-hidden">
//             <GreenEmbers density={0.5} />
//             <div className="absolute inset-0 bg-[linear-gradient(to_right,#34D56208_1px,transparent_1px),linear-gradient(to_bottom,#34D56208_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

//             {/* --- Founders Section --- */}
//             <section className="relative pt-32 pb-20 px-6">
//                 <div className="container mx-auto max-w-7xl">
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         className="text-center mb-20"
//                     >
//                         {/* CHANGED HEADING AS REQUESTED */}
//                         <div className="inline-flex items-center gap-2 mb-6 px-6 py-2 rounded-full border border-[#34D562]/30 bg-[#34D562]/10">
//                             <Sparkles size={18} className="text-[#34D562]" />
//                             <span className="text-[#34D562] font-mono tracking-widest uppercase text-sm font-bold">Our Guiding Lights</span>
//                         </div>
//                         <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
//                             Mentors & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D562] to-[#28a74b]">Visionaries</span>
//                         </h1>
//                         <p className="text-xl text-gray-400 max-w-3xl mx-auto">
//                             Guided by a passion for education and a commitment to empowering the next generation.
//                         </p>
//                     </motion.div>

//                     {/* Founder & CTO/COO Grid - EXISTING SECTION KEPT AS IS */}
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
//                         {/* Card 1 */}
//                         <div className="group relative">
//                             <div className="absolute -inset-1 bg-gradient-to-b from-[#34D562]/20 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
//                             <div className="relative h-[350px] md:h-[400px] lg:h-[450px] xl:h-[500px] rounded-3xl overflow-hidden border border-white/10 group-hover:border-[#34D562]/50 transition-colors bg-[#0A0A0A]">
//                                 <img src={F1Img} alt="Vikas Yadav" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700" />
//                                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
//                                 <div className="absolute bottom-0 left-0 right-0 p-8">
//                                     <h3 className="text-2xl font-bold text-white mb-1">Vikas Yadav</h3>
//                                     <p className="text-[#34D562] font-mono text-sm mb-4">CTO & Co-Founder</p>
//                                     <p className="text-gray-400 text-sm leading-relaxed mb-6">"Technology is the bridge between potential and possibility. We're building that bridge for every student in Bharat."</p>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Card 2 - Main Founder */}
//                         <div className="group relative md:-mt-12">
//                             <div className="absolute -inset-1 bg-gradient-to-b from-[#34D562] to-[#28a74b] rounded-3xl opacity-20 blur-xl group-hover:opacity-30 transition-opacity" />
//                             <div className="relative h-[350px] md:h-[450px] lg:h-[500px] xl:h-[550px] rounded-3xl overflow-hidden border-2 border-[#34D562] bg-[#0A0A0A] shadow-[0_0_50px_rgba(52,213,98,0.15)]">
<img src={FounderImg} alt="Founder" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700" />
//                                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
//                                 <div className="absolute bottom-0 left-0 right-0 p-8 text-center">
//                                     <div className="inline-block px-4 py-1 rounded-full bg-[#34D562] text-black font-bold text-xs mb-4">FOUNDER</div>
//                                     <h3 className="text-3xl font-bold text-white mb-1">Sumit Kumar</h3>
//                                     <p className="text-[#34D562] font-mono mb-6">CEO & Founder</p>
//                                     <div className="relative">
//                                         <Quote className="absolute -top-4 -left-2 text-[#34D562]/20 w-8 h-8" />
//                                         <p className="text-gray-300 italic relative z-10">"We are not just teaching code; we are crafting careers and changing lives, one student at a time."</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Card 3 */}
//                         <div className="group relative">
//                             <div className="absolute -inset-1 bg-gradient-to-b from-[#34D562]/20 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
//                             <div className="relative h-[350px] md:h-[400px] lg:h-[450px] xl:h-[500px] rounded-3xl overflow-hidden border border-white/10 group-hover:border-[#34D562]/50 transition-colors bg-[#0A0A0A]">
//                                 <img src={F2Img} alt="CPO" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700" />
//                                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
//                                 <div className="absolute bottom-0 left-0 right-0 p-8">
//                                     <h3 className="text-2xl font-bold text-white mb-1">Aurelia</h3>
//                                     <p className="text-[#34D562] font-mono text-sm mb-4">COO & Co-Founder</p>
//                                     <p className="text-gray-400 text-sm leading-relaxed mb-6">"Operational excellence meets educational empathy. We ensure every student's journey is smooth and impactful."</p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* --- Management Team (NEW) --- */}
//                     <div className="mb-32">
//                         <motion.div
//                             initial={{ opacity: 0 }}
//                             whileInView={{ opacity: 1 }}
//                             className="text-center mb-12"
//                         >
//                             <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Management <span className="text-[#34D562]">Team</span></h2>
//                         </motion.div>

//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
//                             {/* Raj Kumar Sahoo */}
//                             <div className="flex flex-col items-center text-center group">
//                                 <div className="relative w-64 h-64 mb-6 rounded-full overflow-hidden border-4 border-white/10 group-hover:border-[#34D562] transition-colors duration-500 relative">
//                                     <img src={RajImg} alt="Raj Kumar Sahoo" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700" />
//                                 </div>
//                                 <h3 className="text-2xl font-bold text-white mb-1">Raj Kumar Sahoo</h3>
//                                 <p className="text-[#34D562] font-mono text-sm mb-4 uppercase tracking-wider">Associate Director Business & Operations</p>
//                                 <p className="text-gray-400 italic max-w-sm">"Driving growth through efficient operations and strategic partnerships."</p>
//                             </div>

//                             {/* Vivek Yadav */}
//                             <div className="flex flex-col items-center text-center group">
//                                 <div className="relative w-64 h-64 mb-6 rounded-full overflow-hidden border-4 border-white/10 group-hover:border-[#34D562] transition-colors duration-500 relative">
//                                     <img src={VivekImg} alt="Mr Vivek Yadav" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700" />
//                                 </div>
//                                 <h3 className="text-2xl font-bold text-white mb-1">Mr. Vivek Yadav</h3>
//                                 <p className="text-[#34D562] font-mono text-sm mb-4 uppercase tracking-wider">HR and Admin Head</p>
//                                 <p className="text-gray-400 italic max-w-sm">"Building a culture of excellence and inclusivity for our team and students."</p>
//                             </div>
//                         </div>
//                     </div>

//                     {/* --- Leadership Team (NEW) --- */}
//                     <div className="mb-32">
//                         <motion.div
//                             initial={{ opacity: 0 }}
//                             whileInView={{ opacity: 1 }}
//                             className="text-center mb-12"
//                         >
//                             <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Heads of <span className="text-[#34D562]">Institute</span></h2>
//                         </motion.div>

//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                             {/* Ayush Chauhan */}
//                             <div className="group relative bg-[#0A0A0A] rounded-2xl overflow-hidden border border-white/5 hover:border-[#34D562]/30 transition-all duration-500">
//                                 <div className="h-80 overflow-hidden">
//                                     <img src={AyushImg} alt="Ayush Chauhan" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
//                                 </div>
//                                 <div className="p-6 text-center">
//                                     <h3 className="text-xl font-bold text-white mb-1">Ayush Chauhan</h3>
//                                     <p className="text-[#34D562] text-sm font-mono">Head of Institute</p>
//                                 </div>
//                             </div>

//                             {/* Sachin Kumar Gupta */}
//                             <div className="group relative bg-[#0A0A0A] rounded-2xl overflow-hidden border border-white/5 hover:border-[#34D562]/30 transition-all duration-500">
//                                 <div className="h-80 overflow-hidden">
//                                     <img src={SachinImg} alt="Sachin Kumar Gupta" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
//                                 </div>
//                                 <div className="p-6 text-center">
//                                     <h3 className="text-xl font-bold text-white mb-1">Sachin Kumar Gupta</h3>
//                                     <p className="text-[#34D562] text-sm font-mono">Head of Institute</p>
//                                 </div>
//                             </div>

//                             {/* Vipul Parmar */}
//                             <div className="group relative bg-[#0A0A0A] rounded-2xl overflow-hidden border border-white/5 hover:border-[#34D562]/30 transition-all duration-500">
//                                 <div className="h-80 overflow-hidden">
//                                     <img src={VipulImg} alt="Vipul Parmar" className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
//                                 </div>
//                                 <div className="p-6 text-center">
//                                     <h3 className="text-xl font-bold text-white mb-1">Vipul Parmar</h3>
//                                     <p className="text-[#34D562] text-sm font-mono">Head of Institute</p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>


//                     {/* --- Culture / Group Section --- */}
//                     <div className="mb-32">
//                         <motion.div
//                             initial={{ opacity: 0, y: 40 }}
//                             whileInView={{ opacity: 1, y: 0 }}
//                             viewport={{ once: true }}
//                             transition={{ duration: 0.6 }}
//                             className="flex flex-col lg:flex-row gap-12 items-center bg-[#0A0A0A] p-8 rounded-3xl border border-white/10"
//                         >
//                             <div className="lg:w-1/2 relative group w-full">
//                                 <div className="absolute -inset-4 bg-gradient-to-r from-[#34D562]/20 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
//                                 <div className="relative rounded-3xl overflow-hidden border-2 border-white/10 group-hover:border-[#34D562]/50 transition-all duration-500">
//                                     <img
//                                         src={S3Img}
//                                         alt="Geeks of Gurukul Team Culture"
//                                         className="w-full h-80 md:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
//                                     />
//                                     <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
//                                 </div>
//                             </div>
//                             <div className="lg:w-1/2 space-y-6">
//                                 <div className="flex items-center gap-3 mb-2">
//                                     <Heart size={24} className="text-[#34D562]" />
//                                     <h2 className="text-3xl font-bold text-white">Our <span className="text-[#34D562]">Culture</span></h2>
//                                 </div>
//                                 <div className="h-1 w-20 bg-gradient-to-r from-[#34D562] to-transparent rounded-full" />
//                                 <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
//                                     At Geeks of Gurukul, we believe in celebrating every milestone together. Our culture is built on mutual respect, joyful collaboration, and a shared passion for transforming education.
//                                 </p>
//                                 <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
//                                     Whether it's welcoming new team members or celebrating our successes, we do it with warmth and enthusiasm. We are not just a team; we are a family dedicated to a single mission—empowering Bharat through education.
//                                 </p>
//                             </div>
//                         </motion.div>
//                     </div>

//                     {/* --- About Geeks of Gurukul (RESTORED SECTIONS WITH IMAGES) --- */}
//                     <div className="mb-32">
//                         <div className="text-center max-w-3xl mx-auto mb-16">
//                             <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">About <span className="text-[#34D562]">Geeks of Gurukul</span></h2>
//                             <p className="text-gray-400 text-lg">
//                                 Bridging the gap between tier-2/3 cities and top-tier tech opportunities.
//                             </p>
//                         </div>

//                         <div className="space-y-24">
//                             {/* Section 1: Image Left, Text Right */}
//                             <motion.div
//                                 initial={{ opacity: 0, y: 40 }}
//                                 whileInView={{ opacity: 1, y: 0 }}
//                                 viewport={{ once: true }}
//                                 transition={{ duration: 0.6 }}
//                                 className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center"
//                             >
//                                 <div className="lg:w-5/12 relative group">
//                                     <div className="absolute -inset-4 bg-gradient-to-r from-[#34D562]/20 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
//                                     <div className="relative rounded-3xl overflow-hidden border-2 border-white/10 group-hover:border-[#34D562]/50 transition-all duration-500">
//                                         <img
//                                             src="/assets/images/founders.jpg"
//                                             alt="Geeks of Gurukul Founders"
//                                             className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
//                                         />
//                                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
//                                     </div>
//                                 </div>
//                                 <div className="lg:w-7/12 space-y-6 lg:pl-16">
//                                     <h3 className="text-2xl font-bold text-white">Empowering <span className="text-[#34D562]">Bharat</span></h3>
//                                     <div className="h-1 w-20 bg-gradient-to-r from-[#34D562] to-transparent rounded-full" />
//                                     <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
//                                         In the current educational landscape, students from tier 2 and tier 3 cities often face significant disadvantages in terms of skill development and educational resources. The major edtech companies, despite their substantial funding, predominantly cater to tier 1 cities, leaving a significant portion of India's population underserved.
//                                     </p>
//                                     <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
//                                         Recognizing this gap, we founded <span className="text-[#34D562] font-semibold">Geeks of Gurukul</span> with the primary mission of focusing specifically on these underrepresented regions.
//                                     </p>
//                                 </div>
//                             </motion.div>

//                             {/* Section 2: Text Left, Image Right */}
//                             <motion.div
//                                 initial={{ opacity: 0, y: 40 }}
//                                 whileInView={{ opacity: 1, y: 0 }}
//                                 viewport={{ once: true }}
//                                 transition={{ duration: 0.6 }}
//                                 className="flex flex-col lg:flex-row-reverse gap-12 items-center"
//                             >
//                                 <div className="lg:w-1/2 relative group">
//                                     <div className="absolute -inset-4 bg-gradient-to-l from-[#34D562]/20 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
//                                     <div className="relative rounded-3xl overflow-hidden border-2 border-white/10 group-hover:border-[#34D562]/50 transition-all duration-500">
//                                         <img
//                                             src={Img2}
//                                             alt="Modern Age Gurukul"
//                                             className="w-full h-80 md:h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
//                                         />
//                                         <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
//                                     </div>
//                                 </div>
//                                 <div className="lg:w-1/2 space-y-6">
//                                     <h3 className="text-2xl font-bold text-white">Modern Age <span className="text-[#34D562]">Gurukul</span></h3>
//                                     <div className="h-1 w-20 bg-gradient-to-r from-[#34D562] to-transparent rounded-full" />
//                                     <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
//                                         We are reviving the essence of the ancient Gurukul system, blending it with modern technology to create a holistic learning environment. Our focus is not just on coding, but on character building, discipline, and community.
//                                     </p>
//                                     <div className="flex flex-wrap gap-4 pt-4">
//                                         <div className="px-4 py-2 rounded-full border border-[#34D562]/30 bg-[#34D562]/10 text-[#34D562] text-sm">Gurukul Values</div>
//                                         <div className="px-4 py-2 rounded-full border border-[#34D562]/30 bg-[#34D562]/10 text-[#34D562] text-sm">Future Ready Tech</div>
//                                         <div className="px-4 py-2 rounded-full border border-[#34D562]/30 bg-[#34D562]/10 text-[#34D562] text-sm">Community First</div>
//                                     </div>
//                                 </div>
//                             </motion.div>
//                         </div>
//                     </div>


//                     {/* --- Partners Section (EXISTING SECTION REMAINING) --- */}
//                     <div>
//                         <motion.div
//                             initial={{ opacity: 0, y: 20 }}
//                             whileInView={{ opacity: 1, y: 0 }}
//                             viewport={{ once: true }}
//                             className="text-center mb-16"
//                         >
//                             <div className="inline-flex items-center gap-2 mb-6 px-6 py-2 rounded-full border border-[#34D562]/30 bg-[#34D562]/10">
//                                 <Users size={18} className="text-[#34D562]" />
//                                 <span className="text-[#34D562] font-mono tracking-widest uppercase text-sm font-bold">Our Network</span>
//                             </div>
//                             <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
//                                 Partnered <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D562] to-[#28a74b]">Institutes</span>
//                             </h2>
//                         </motion.div>

//                         <div className="relative">
//                             <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#030303] to-transparent z-10" />
//                             <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#030303] to-transparent z-10" />

//                             <Marquee gradient={false} speed={40} className="py-8">
//                                 {partners.map((partner, index) => (
//                                     <div key={index} className="mx-8 group transition-all duration-300">
//                                         <div className="h-20 w-48 flex items-center justify-center p-4 rounded-xl bg-white/5 border border-white/10 group-hover:border-[#34D562]/50 group-hover:bg-[#34D562]/5 transition-all">
//                                             <img
//                                                 src={partner.logo}
//                                                 alt={partner.name}
//                                                 className="max-h-full max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 opacity-70 group-hover:opacity-100"
//                                             />
//                                         </div>
//                                     </div>
//                                 ))}
//                             </Marquee>
//                             <Marquee gradient={false} speed={40} direction="right" className="py-8">
//                                 {partners.map((partner, index) => (
//                                     <div key={index} className="mx-8 group transition-all duration-300">
//                                         <div className="h-20 w-48 flex items-center justify-center p-4 rounded-xl bg-white/5 border border-white/10 group-hover:border-[#34D562]/50 group-hover:bg-[#34D562]/5 transition-all">
//                                             <img
//                                                 src={partner.logo}
//                                                 alt={partner.name}
//                                                 className="max-h-full max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 opacity-70 group-hover:opacity-100"
//                                             />
//                                         </div>
//                                     </div>
//                                 ))}
//                             </Marquee>
//                         </div>
//                     </div>

//                 </div>
//             </section>
//         </div>
//     );
// };

// export default AboutGoG;
