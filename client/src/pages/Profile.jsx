import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { motion } from "framer-motion";
import authService from "../services/authService";

const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || "",
        email: user.email || "",
        password: "",
      });
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });
    
    try {
      const dataToUpdate = {
        username: formData.username,
        email: formData.email,
      };
      
      // Only include password if it was changed
      if (formData.password.trim() !== "") {
        dataToUpdate.password = formData.password;
      }

      const response = await authService.updateProfile(dataToUpdate);
      if (response.success) {
        updateUser(response.user);
        setMessage({ text: "Profile updated successfully!", type: "success" });
        setFormData({ ...formData, password: "" }); // clear password field
      }
    } catch (error) {
      console.error("Profile update error:", error);
      setMessage({ 
        text: error.response?.data?.message || "Failed to update profile", 
        type: "error" 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto py-24 px-4"
    >
      <div className="card-glass p-8">
        <h2 className="text-3xl font-bold mb-6 text-white font-display">User Profile</h2>
        
        {message.text && (
          <div className={`p-4 rounded-lg mb-6 text-sm ${
            message.type === "success" 
              ? "bg-green-500/20 text-green-300 border border-green-500/50" 
              : "bg-red-500/20 text-red-300 border border-red-500/50"
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleUpdate} className="space-y-6">
          <div>
            <label className="block text-sm text-slate-400 mb-2">Username</label>
            <input 
              type="text" 
              className="input-field"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              required
            />
          </div>
          
          <div>
            <label className="block text-sm text-slate-400 mb-2">Email Address</label>
            <input 
              type="email" 
              className="input-field"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-2">New Password (optional)</label>
            <input 
              type="password" 
              className="input-field"
              placeholder="Leave blank to keep current password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              minLength="6"
            />
          </div>
          
          <div className="pt-4 border-t border-white/10 flex justify-between items-center">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Current Plan</label>
              <div className="inline-block bg-primary/20 text-primary px-4 py-1.5 rounded-full text-sm font-bold tracking-wide">
                {user?.plan ? user.plan.toUpperCase() : 'NONE'}
              </div>
            </div>
            
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Updating..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default Profile;
