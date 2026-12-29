import { useState } from "react";
import { useFormik } from "formik";

function Contact() {
    const [submitted, setSubmitted] = useState(false);

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            destination: "",
            message: "",
        },

        validate: (values) => {
            const errors = {};

            if (!values.name.trim()) {
                errors.name = "Name is required";
            }

            if (!values.email.trim()) {
                errors.email = "Email is required";
            } else if (!/\S+@\S+\.\S+/.test(values.email)) {
                errors.email = "Enter a valid email";
            }

            if (!values.destination) {
                errors.destination = "Please select a destination";
            }

            if (!values.message.trim()) {
                errors.message = "Message is required";
            }

            return errors;
        },

        onSubmit: (values, { resetForm }) => {
            console.log("Travel Enquiry:", values);

            setSubmitted(true);

            // Clear all form values
            resetForm();

            // Hide success message after 4 seconds
            setTimeout(() => {
                setSubmitted(false);
            }, 4000);
        },
    });

    return (
        <main
            style={{
                minHeight: "80vh",
                padding: "80px 20px",
            }}
        >
            <div
                style={{
                    maxWidth: "700px",
                    margin: "0 auto",
                }}
            >
                <div
                    style={{
                        textAlign: "center",
                        marginBottom: "40px",
                    }}
                >
                    <p className="section-label">
                        PLAN YOUR JOURNEY
                    </p>

                    <h1>Travel Enquiry</h1>

                    <p>
                        Tell us about your next trip.
                    </p>
                </div>

                <form
                    onSubmit={formik.handleSubmit}
                    style={{
                        background: "#102a32",
                        padding: "35px",
                        borderRadius: "20px",
                        border: "1px solid rgba(98, 230, 210, 0.2)",
                    }}
                >

                    {/* NAME */}

                    <div style={{ marginBottom: "20px" }}>
                        <label>Name</label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            style={{
                                width: "100%",
                                padding: "14px",
                                marginTop: "8px",
                                borderRadius: "10px",
                                border: "1px solid #62e6d2",
                                background: "#07151b",
                                color: "white",
                                boxSizing: "border-box",
                            }}
                        />

                        {formik.touched.name &&
                            formik.errors.name && (
                                <small
                                    style={{
                                        color: "#ff8f70",
                                        display: "block",
                                        marginTop: "6px",
                                    }}
                                >
                                    {formik.errors.name}
                                </small>
                            )}
                    </div>

                    {/* EMAIL */}

                    <div style={{ marginBottom: "20px" }}>
                        <label>Email</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            style={{
                                width: "100%",
                                padding: "14px",
                                marginTop: "8px",
                                borderRadius: "10px",
                                border: "1px solid #62e6d2",
                                background: "#07151b",
                                color: "white",
                                boxSizing: "border-box",
                            }}
                        />

                        {formik.touched.email &&
                            formik.errors.email && (
                                <small
                                    style={{
                                        color: "#ff8f70",
                                        display: "block",
                                        marginTop: "6px",
                                    }}
                                >
                                    {formik.errors.email}
                                </small>
                            )}
                    </div>

                    {/* DESTINATION */}

                    <div style={{ marginBottom: "20px" }}>
                        <label>Destination</label>

                        <select
                            name="destination"
                            value={formik.values.destination}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            style={{
                                width: "100%",
                                padding: "14px",
                                marginTop: "8px",
                                borderRadius: "10px",
                                border: "1px solid #62e6d2",
                                background: "#07151b",
                                color: "white",
                                boxSizing: "border-box",
                            }}
                        >
                            <option value="">
                                Choose a destination
                            </option>

                            <option value="Santorini">
                                Santorini
                            </option>

                            <option value="Bali">
                                Bali
                            </option>

                            <option value="Swiss Alps">
                                Swiss Alps
                            </option>

                            <option value="Dubai">
                                Dubai
                            </option>

                            <option value="Kyoto">
                                Kyoto
                            </option>

                            <option value="Queenstown">
                                Queenstown
                            </option>
                        </select>

                        {formik.touched.destination &&
                            formik.errors.destination && (
                                <small
                                    style={{
                                        color: "#ff8f70",
                                        display: "block",
                                        marginTop: "6px",
                                    }}
                                >
                                    {formik.errors.destination}
                                </small>
                            )}
                    </div>

                    {/* MESSAGE */}

                    <div style={{ marginBottom: "25px" }}>
                        <label>Message</label>

                        <textarea
                            name="message"
                            rows="5"
                            placeholder="Tell us about your travel plans..."
                            value={formik.values.message}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            style={{
                                width: "100%",
                                padding: "14px",
                                marginTop: "8px",
                                borderRadius: "10px",
                                border: "1px solid #62e6d2",
                                background: "#07151b",
                                color: "white",
                                boxSizing: "border-box",
                                resize: "vertical",
                            }}
                        />

                        {formik.touched.message &&
                            formik.errors.message && (
                                <small
                                    style={{
                                        color: "#ff8f70",
                                        display: "block",
                                        marginTop: "6px",
                                    }}
                                >
                                    {formik.errors.message}
                                </small>
                            )}
                    </div>

                    {/* BUTTON */}

                    <button
                        type="submit"
                        style={{
                            width: "100%",
                            padding: "15px",
                            border: "none",
                            borderRadius: "10px",
                            background: "#62e6d2",
                            color: "#07151b",
                            fontSize: "16px",
                            fontWeight: "700",
                            cursor: "pointer",
                        }}
                    >
                        Send Enquiry →
                    </button>

                    {/* SUCCESS */}

                    {submitted && (
                        <p
                            style={{
                                textAlign: "center",
                                marginTop: "20px",
                                color: "#62e6d2",
                                fontWeight: "600",
                            }}
                        >
                            ✓ Enquiry submitted successfully!
                        </p>
                    )}

                </form>
            </div>
        </main>
    );
}

export default Contact;