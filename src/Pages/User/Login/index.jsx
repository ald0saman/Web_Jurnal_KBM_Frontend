import "./Login.style.css";

// Axios
import axios from "axios";

// React
import { useState } from "react";

// React Bootstrap Icons
import * as Icon from "react-bootstrap-icons";

// React Bootstrap
import { Container, Form, Button, InputGroup, Spinner } from "react-bootstrap";

// React Router Dom
import { useNavigate } from "react-router-dom";

// Sweet Alert
import Swal from "sweetalert2";

const PageLogin = () => {
    const navigate = useNavigate();
    
    const [isLoading, setIsLoading] = useState(false);

    const [nipValue, setNipValue] = useState("");
    const [passwordValue, setPasswordValue] = useState("");
    const [passwordShow, setPasswordShow] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault(); if (isLoading) return 1;

        if (nipValue === "" || nipValue.length < 18 || nipValue === null || nipValue === undefined) {
            return Swal.fire({
                title: "Opss!",
                text: "NIP is required or NIP must be 18 digits!",
                icon: "error"
            });
        } else if (passwordValue === "" || passwordValue.length < 8 || passwordValue === null || passwordValue === undefined) {
            return Swal.fire({
                title: "Opss!",
                text: "Password is required or Password must be 8 digits!",
                icon: "error"
            });
        }

        setIsLoading(true);

        const formData = new FormData();
        formData.append("nip", nipValue);
        formData.append("password", passwordValue);

        axios.defaults.headers.common["Accept"] = "application/json";
        await axios.post(`${process.env.REACT_APP_API_URL}/api/user/login`, formData).then((res) => {
            setIsLoading(false);

            localStorage.setItem("accessToken", res.data.accessToken);
            localStorage.setItem("users", JSON.stringify(res.data.data));

            return navigate("/dashboard");
        }).catch((err) => {
            setIsLoading(false);

            if (err.response.status === 401) { 
                return Swal.fire({
                    title: "Oops!",
                    text: err?.response?.data?.message,
                    icon: "error"
                });
            } else if (err.response.status === 422) {
                return Swal.fire({
                    title: "Oops!",
                    text: err?.response?.data?.errors?.nip || err?.response?.data?.errors?.password,
                    icon: "error"
                });
            } else {
                return Swal.fire({
                    title: "Oops!",
                    text: "Something went wrong, please try again later.",
                    icon: "error"
                });
            }
        });
        return 1;
    };

    return (
        <section id="login" className="login">
            <Container className="d-flex flex-column align-items-center justify-content-center">
                <Icon.Journal size={100} color="#2099FF" />
                <form method="POST" onSubmit={handleSubmit}>
                <Form.Label htmlFor="nip">Nomor Induk Pegawai</Form.Label>
                    <InputGroup className="mb-3">
                        <Form.Control id="nip" type="number" placeholder="Masukkan Nomor Induk Pegawai Anda" onChange={(e) => setNipValue(e.target.value)} />
                    </InputGroup>

                    <Form.Label htmlFor="password">Password</Form.Label>
                    <InputGroup className="mb-4">
                        <Form.Control id="password" type={passwordShow ? "text" : "password"} placeholder="Masukkan password Anda" onChange={(e) => setPasswordValue(e.target.value)} />
                        <InputGroup.Text onClick={() => setPasswordShow(!passwordShow)} style={{ cursor: "pointer" }}>
                            {passwordShow ? <Icon.EyeFill /> : <Icon.EyeSlashFill />}
                        </InputGroup.Text>
                    </InputGroup>

                    <Button type="submit" disabled={isLoading}>{isLoading && <Spinner animation="border" size="sm" className="me-2" />}Masuk</Button>
                </form>
                <p className="text-register">Tidak punya akun?{" "}<span className="text-primary" onClick={() => navigate("/user/register")}>Buat akun</span></p>
            </Container>
        </section>
    );
};

export default PageLogin;
