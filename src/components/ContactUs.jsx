import { useState } from 'react';

export default function ContactUs(){
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        query: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you for contacting us! We'll get back to you soon.");
        setFormData({
            name: "",
            email: "",
            query: ""
        });
    };

    return(
        <div>
            <h1 className="contact-heading">Contact Us</h1>
            <div className="contact">
                <input 
                    type="text" 
                    name="name"
                    placeholder="Enter your name" 
                    value={formData.name}
                    onChange={handleChange}
                />
                <input 
                    type="email" 
                    name="email"
                    placeholder="Enter your email" 
                    value={formData.email}
                    onChange={handleChange}
                />
                <textarea 
                    name="query" 
                    cols="30" 
                    rows="8" 
                    placeholder="Enter your query"
                    value={formData.query}
                    onChange={handleChange}
                />
                <button onClick={handleSubmit}>Submit</button>
            </div>
        </div>
    )
}