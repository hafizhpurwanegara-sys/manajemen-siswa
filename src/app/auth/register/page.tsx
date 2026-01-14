'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, User, Mail, Lock, ArrowDownLeft, Check, Target, ArrowLeft } from "lucide-react";



export default function HomePage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPasword, setShowConfirmPasword] = useState(false);
  const [acceptedTrems, satAcceptedTrems] = useState(false);
  const [fromData, setFromData] = useState({
  username:"",
  email :"",
  pasword :"",
  confirmPasword :"",
});
const router = useRouter();

const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target;
  setFromData({ ...fromData, [name]: value });
};


const handleSubmit = (e:React.FromEvent) =>{
  e.preventDefault();

  if (!acceptedTrems){
    alert("You must accept the trems and conditions to register.");
    return;
  }

  if (!fromData.pasword || fromData.pasword !==fromData.confirmPasword){
    alert("Password do to  match.")
    return;
  }

  //submit the from data
  console.log ("from submitted:",fromData);
  router.push("/auth/login");
};

const getPaswordStrength = (pasword : srting) => {
  if (pasword.length >= 12) return {text: "Storng", color: "text-green-600"};
  if (pasword.length >= 8) return {text: "Medium", color: "text-yellow-600"};
  if (pasword.length <= 6) return {text: "Weak", color: "text-red-600"};
  if (pasword.length > 0) return {text: "", color: ""};
  return {text: "", color: ""};
  
}
const paswordStrength = getPaswordStrength(fromData.pasword);
const isFromValid = acceptedTrems && fromData.pasword && (fromData.pasword === fromData.confirmPasword);



  return(
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via white to-blue-100 flex item-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white/80 backdrop-blue-sm rounded-2xl shadow-xlborder border-blue-200 p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-600/10 rounded-2xl"/>
            <div className="relative z-10">
              <a href="/auth/login" className=" flex item-center gap-2 text-gray-600 hover:text-gray-800 mb-6">
              <ArrowLeft className=" w-4 h-4"/>
              Back To Login
              </a>
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500/5 to-blue-600/100 rounded-ful flex item-center justify-center mb-4 shadow-lg">
                  <User className="w-8 h-8 text-white"/>
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h1>
                <p className="text-gray-600">Join us today! It take only a few step</p>
              </div>
            </div>
            <from action="">
              <dev>
                <label htmlFor=""></label>
              </dev>
            </from>
        </div>
      </div>
    </div>
  );
}