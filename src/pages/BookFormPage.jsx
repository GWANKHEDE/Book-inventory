import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';

const BookFormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        title: '',
        author: '',
        publisher: '',
        year: '',
        overview: '',
        email: ''
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(isEditMode);

    useEffect(() => {
        if (isEditMode) {
            const fetchBook = async () => {
                try {
                    const data = await api.getBookById(id);
                    if (data) {
                        setFormData({
                            title: data.title || '',
                            author: data.author || '',
                            publisher: data.publisher || '',
                            year: data.year ? data.year.toString() : '',
                            overview: data.overview || '',
                            email: data.email || ''
                        });
                    } else {
                        navigate('/');
                    }
                } catch (error) {
                    console.error("Failed to load book", error);
                } finally {
                    setInitialLoading(false);
                }
            };
            fetchBook();
        }
    }, [id, isEditMode, navigate]);

    const validate = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = "Title is required";
        if (!formData.author.trim()) newErrors.author = "Author is required";
        if (!formData.publisher.trim()) newErrors.publisher = "Publisher is required";

        if (!formData.year) {
            newErrors.year = "Year is required";
        } else if (!/^\d+$/.test(formData.year)) {
            newErrors.year = "Year must be a valid integer";
        } else {
            const currentYear = new Date().getFullYear();
            if (parseInt(formData.year) > currentYear + 1) {
                newErrors.year = "Year cannot be in the future";
            }
        }

        if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setLoading(true);
        try {
            const payload = {
                ...formData,
                year: parseInt(formData.year)
            };

            if (isEditMode) {
                await api.updateBook(id, payload);
            } else {
                await api.createBook(payload);
            }
            navigate('/');
        } catch (error) {
            console.error("Failed to save book", error);
            alert("Failed to save book. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (initialLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {isEditMode ? 'Edit Book' : 'Add New Book'}
                </h2>
                <Link to="/" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                    Cancel
                </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Book Title <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="title"
                            id="title"
                            value={formData.title}
                            onChange={handleChange}
                            className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm 
                                ${errors.title
                                    ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                                    : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white'
                                } border p-2`}
                            placeholder="e.g. The Great Gatsby"
                        />
                        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
                    </div>

                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="author" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Author <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="author"
                                id="author"
                                value={formData.author}
                                onChange={handleChange}
                                className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm border p-2
                                    ${errors.author ? 'border-red-300' : 'border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white'}`}
                            />
                            {errors.author && <p className="mt-1 text-sm text-red-600">{errors.author}</p>}
                        </div>

                        <div>
                            <label htmlFor="year" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Publication Year <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="year"
                                id="year"
                                value={formData.year}
                                onChange={handleChange}
                                placeholder="YYYY"
                                className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm border p-2
                                    ${errors.year ? 'border-red-300' : 'border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white'}`}
                            />
                            {errors.year && <p className="mt-1 text-sm text-red-600">{errors.year}</p>}
                        </div>
                    </div>

                    <div>
                        <label htmlFor="publisher" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Publisher <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="publisher"
                            id="publisher"
                            value={formData.publisher}
                            onChange={handleChange}
                            className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm border p-2
                                ${errors.publisher ? 'border-red-300' : 'border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white'}`}
                        />
                        {errors.publisher && <p className="mt-1 text-sm text-red-600">{errors.publisher}</p>}
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Publisher Contact Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm border p-2
                                ${errors.email ? 'border-red-300' : 'border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white'}`}
                            placeholder="contact@publisher.com"
                        />
                        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                    </div>

                    <div>
                        <label htmlFor="overview" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Overview
                        </label>
                        <textarea
                            name="overview"
                            id="overview"
                            rows={4}
                            value={formData.overview}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={loading}
                            className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : (isEditMode ? 'Update Book' : 'Add Book')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookFormPage;
