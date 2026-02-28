import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { FiLogOut, FiPlus, FiEdit2, FiTrash2, FiMessageSquare, FiFolder, FiCheck } from 'react-icons/fi';

const AdminDashboard = () => {
    const { userInfo, logout } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('projects'); // 'projects' or 'messages'
    const [projects, setProjects] = useState([]);
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    // Form State
    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentId, setCurrentId] = useState(null);
    const [formData, setFormData] = useState({
        title: '', description: '', image: '', techStack: '', githubLink: '', liveDemo: ''
    });

    const axiosConfig = { withCredentials: true };

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'projects') {
                const { data } = await axios.get('http://localhost:5000/api/projects');
                setProjects(data);
            } else {
                const { data } = await axios.get('http://localhost:5000/api/contact', axiosConfig);
                setMessages(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const resetForm = () => {
        setFormData({ title: '', description: '', image: '', techStack: '', githubLink: '', liveDemo: '' });
        setIsEditing(false);
        setCurrentId(null);
        setShowForm(false);
    };

    const handleEdit = (project) => {
        setFormData({
            ...project,
            techStack: project.techStack.join(', ')
        });
        setIsEditing(true);
        setCurrentId(project._id);
        setShowForm(true);
    };

    const handleDeleteProject = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await axios.delete(`http://localhost:5000/api/projects/${id}`, axiosConfig);
                fetchData();
            } catch (error) {
                console.error(error);
                alert(error.response?.data?.message || 'Error deleting project');
            }
        }
    };

    const handleProjectSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...formData,
                techStack: formData.techStack.split(',').map(item => item.trim()).filter(item => item !== '')
            };

            if (isEditing) {
                await axios.put(`http://localhost:5000/api/projects/${currentId}`, payload, axiosConfig);
            } else {
                await axios.post('http://localhost:5000/api/projects', payload, axiosConfig);
            }

            resetForm();
            fetchData();
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Error saving project');
        }
    };

    const handleMarkRead = async (id) => {
        try {
            await axios.put(`http://localhost:5000/api/contact/${id}`, {}, axiosConfig);
            fetchData();
        } catch (error) {
            console.error(error);
        }
    };

    const handleDeleteMessage = async (id) => {
        if (window.confirm('Are you sure you want to delete this message?')) {
            try {
                await axios.delete(`http://localhost:5000/api/contact/${id}`, axiosConfig);
                fetchData();
            } catch (error) {
                console.error(error);
            }
        }
    };

    return (
        <div className="container mx-auto px-6 lg:px-12 py-10 min-h-[calc(100vh-160px)]">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 pb-6 border-b border-glass-border">
                <div>
                    <h1 className="text-3xl font-bold font-poppins text-gradient">Admin Dashboard</h1>
                    <p className="text-text-color opacity-80 mt-1">Welcome back, {userInfo?.name}</p>
                </div>
                <button
                    onClick={logout}
                    className="mt-4 md:mt-0 flex items-center gap-2 px-5 py-2 glass text-red-500 hover:bg-red-500 hover:text-white rounded-full transition-colors border border-red-500/20 font-medium"
                >
                    <FiLogOut /> Logout
                </button>
            </div>

            {/* Tabs */}
            <div className="flex space-x-4 mb-8">
                <button
                    onClick={() => setActiveTab('projects')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${activeTab === 'projects'
                            ? 'bg-gradient-custom text-white shadow-lg shadow-primary-light/30'
                            : 'glass text-text-color hover:bg-card-bg'
                        }`}
                >
                    <FiFolder /> Manage Projects
                </button>
                <button
                    onClick={() => setActiveTab('messages')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${activeTab === 'messages'
                            ? 'bg-gradient-custom text-white shadow-lg shadow-primary-light/30'
                            : 'glass text-text-color hover:bg-card-bg'
                        }`}
                >
                    <FiMessageSquare /> View Messages
                </button>
            </div>

            {/* Content Area */}
            <div className="glass p-6 md:p-8 rounded-2xl min-h-[500px]">
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-light"></div>
                    </div>
                ) : (
                    <>
                        {/* PROJECTS TAB */}
                        {activeTab === 'projects' && (
                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-semibold font-poppins">Projects Portfolio</h2>
                                    {!showForm && (
                                        <button
                                            onClick={() => setShowForm(true)}
                                            className="flex items-center gap-2 px-4 py-2 bg-primary-light text-white rounded-lg hover:bg-primary-dark transition-colors"
                                        >
                                            <FiPlus /> Add Project
                                        </button>
                                    )}
                                </div>

                                {showForm ? (
                                    <div className="bg-slate-100 dark:bg-slate-800/50 p-6 rounded-xl border border-glass-border mb-8">
                                        <h3 className="text-xl font-medium mb-4">{isEditing ? 'Edit Project' : 'Add New Project'}</h3>
                                        <form onSubmit={handleProjectSubmit} className="space-y-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm mb-1 opacity-80">Title</label>
                                                    <input type="text" name="title" value={formData.title} onChange={handleInputChange} required className="w-full p-2 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm mb-1 opacity-80">Image URL</label>
                                                    <input type="text" name="image" value={formData.image} onChange={handleInputChange} required className="w-full p-2 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700" />
                                                </div>
                                                <div className="md:col-span-2">
                                                    <label className="block text-sm mb-1 opacity-80">Description</label>
                                                    <textarea name="description" value={formData.description} onChange={handleInputChange} required rows="3" className="w-full p-2 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700"></textarea>
                                                </div>
                                                <div className="md:col-span-2">
                                                    <label className="block text-sm mb-1 opacity-80">Tech Stack (comma separated)</label>
                                                    <input type="text" name="techStack" value={formData.techStack} onChange={handleInputChange} required className="w-full p-2 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700" placeholder="e.g. React, Node.js, MongoDB" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm mb-1 opacity-80">GitHub Link</label>
                                                    <input type="text" name="githubLink" value={formData.githubLink} onChange={handleInputChange} className="w-full p-2 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm mb-1 opacity-80">Live Demo Link</label>
                                                    <input type="text" name="liveDemo" value={formData.liveDemo} onChange={handleInputChange} className="w-full p-2 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700" />
                                                </div>
                                            </div>
                                            <div className="flex gap-4 mt-6">
                                                <button type="submit" className="px-6 py-2 bg-gradient-custom text-white rounded-lg font-medium">
                                                    {isEditing ? 'Update Project' : 'Save Project'}
                                                </button>
                                                <button type="button" onClick={resetForm} className="px-6 py-2 bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg font-medium">
                                                    Cancel
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                ) : (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="border-b border-glass-border text-sm opacity-80">
                                                    <th className="pb-3 font-medium">Title</th>
                                                    <th className="pb-3 font-medium hidden md:table-cell">Tech Stack</th>
                                                    <th className="pb-3 font-medium">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {projects.length === 0 ? (
                                                    <tr><td colSpan="3" className="py-4 text-center opacity-70">No projects found.</td></tr>
                                                ) : (
                                                    projects.map(project => (
                                                        <tr key={project._id} className="border-b border-glass-border/50 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors">
                                                            <td className="py-4 font-medium">{project.title}</td>
                                                            <td className="py-4 hidden md:table-cell text-sm opacity-80">
                                                                {project.techStack.join(', ')}
                                                            </td>
                                                            <td className="py-4">
                                                                <div className="flex gap-3">
                                                                    <button onClick={() => handleEdit(project)} className="p-2 text-blue-500 hover:bg-blue-500/10 rounded-lg transition-colors" title="Edit">
                                                                        <FiEdit2 />
                                                                    </button>
                                                                    <button onClick={() => handleDeleteProject(project._id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors" title="Delete">
                                                                        <FiTrash2 />
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* MESSAGES TAB */}
                        {activeTab === 'messages' && (
                            <div>
                                <h2 className="text-2xl font-semibold font-poppins mb-6">Contact Messages</h2>

                                <div className="space-y-4">
                                    {messages.length === 0 ? (
                                        <p className="text-center opacity-70 py-8">No messages received yet.</p>
                                    ) : (
                                        messages.map(msg => (
                                            <div key={msg._id} className={`p-5 rounded-xl border ${msg.read ? 'bg-transparent border-glass-border opacity-70' : 'bg-slate-100 dark:bg-slate-800/80 border-primary-light/30 shadow-md'} transition-all`}>
                                                <div className="flex justify-between items-start mb-2">
                                                    <div>
                                                        <h4 className="font-bold text-lg">{msg.name}</h4>
                                                        <a href={`mailto:${msg.email}`} className="text-sm text-primary-light dark:text-primary-dark hover:underline">{msg.email}</a>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xs opacity-60 mr-2">
                                                            {new Date(msg.createdAt).toLocaleDateString()}
                                                        </span>
                                                        {!msg.read && (
                                                            <button onClick={() => handleMarkRead(msg._id)} className="p-1.5 bg-green-500/10 text-green-600 dark:text-green-400 rounded-md hover:bg-green-500/20" title="Mark as read">
                                                                <FiCheck />
                                                            </button>
                                                        )}
                                                        <button onClick={() => handleDeleteMessage(msg._id)} className="p-1.5 bg-red-500/10 text-red-600 dark:text-red-400 rounded-md hover:bg-red-500/20" title="Delete message">
                                                            <FiTrash2 />
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="mt-3 p-4 bg-white/50 dark:bg-slate-900/50 rounded-lg text-sm whitespace-pre-wrap">
                                                    {msg.message}
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
