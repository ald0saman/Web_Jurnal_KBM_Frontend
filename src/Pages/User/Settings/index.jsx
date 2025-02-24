import "./Settings.style.css";

// React
import { useEffect, useState } from "react";

// React Bootstrap
import { Form, Button, Container, Spinner } from "react-bootstrap";

// Sweet Alert
import Swal from "sweetalert2";

// Axios
import axios from "axios";

// React Router Dom
import { useNavigate } from "react-router-dom";

const Settings = () => {
    const navigate = useNavigate();

    const [isPageLoading, setIsPageLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const [accessToken, setAccessToken] = useState([]);
    const [accountData, setAccountData] = useState([]);

    const [fotoProfileFile, setFotoProfileFile] = useState(null);
    const [fotoProfilePreview, setFotoProfilePreview] = useState("");
    const [namaValue, setNamaValue] = useState("");
    const [mataPelajaranValue, setMataPelajaranValue] = useState("");
    const [sekolahValue, setSekolahValue] = useState("");

    useEffect(() => {
        if (!localStorage.getItem("accessToken")) return navigate("/user/login");

        setAccessToken(localStorage.getItem("accessToken"));
        setAccountData(JSON.parse(localStorage.getItem("users")));

        axios.defaults.headers.common['Authorization'] = `Bearer ${localStorage.getItem('accessToken')}`;
        axios.defaults.headers.common['Accept'] = 'application/json';
        axios.get(`${process.env.REACT_APP_API_URL}/api/user`).then(() => {
            setIsPageLoading(false);
        }).catch(() => {
            return navigate("/user/login");
        })
    }, [navigate]);

    const handleFotoProfileChange = (e) => {
        if (!e.target.files[0]) return 1;

        setFotoProfileFile(e.target.files[0]);

        const imageURL = URL.createObjectURL(e.target.files[0]);
        setFotoProfilePreview(imageURL);
        return 1;
    };

    const handleSubmit = (e) => {
        e.preventDefault(); if (isLoading) return 1;

        setIsLoading(true);

        const formData = new FormData();
        if (fotoProfileFile) formData.append("foto_profil", fotoProfileFile);
        if (namaValue) formData.append("nama", namaValue);
        if (mataPelajaranValue) formData.append("mata_pelajaran", mataPelajaranValue);
        if (sekolahValue) formData.append("sekolah", sekolahValue);

        axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
        axios.defaults.headers.common['Accept'] = "application/json";
        axios.post(`${process.env.REACT_APP_API_URL}/api/user/update/${accountData.nip}`, formData).then((res) => {
            setIsLoading(false);
            // 
            localStorage.setItem("users", JSON.stringify(res.data.data));
            // 
            return Swal.fire({
                title: "Success!",
                text: "User data has been updated successfully.",
                icon: "success"
            });
        }).catch((err) => {
            setIsLoading(false);
            // 
            if (err?.response?.status === 422) {
                return Swal.fire({
                    title: "Oops!",
                    text: err.response.data.errors.foto_profil || err.response.data.errors.nama || err.response.data.errors.mata_pelajaran || err.response.data.errors.sekolah,
                    icon: "error"
                });
            } else if (err?.response?.status === 404) {
                return Swal.fire({
                    title: "Oops!",
                    text: err.response.data.message,
                    icon: "error"
                });
            } else {
                return Swal.fire({
                    title: "Oops!",
                    text: "Something went wrong, please try again later.",
                    icon: "error"
                });
            }
        })
        return 1;
    }

    if (!isPageLoading) return (
        <section id="settings" className="settings">
            <Container>
                <header>
                    <h3 className="text-primary">Settings</h3>
                </header>
                <main>
                    <div className="profile">
                        <div className="image">
                            <img src={fotoProfilePreview || `${process.env.REACT_APP_API_URL}/storage/profile-picture/${accountData.foto_profil || "User_Profile.png"}`} alt=""/>
                        </div>
                    </div>
                    <form method="POST" onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Foto Profil</Form.Label>
                            <Form.Control type="file" accept="image/*" onChange={handleFotoProfileChange} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Nama</Form.Label>
                            <Form.Control type="text" placeholder="Masukkan nama Anda" defaultValue={accountData.nama} onChange={(e) => setNamaValue(e.target.value)} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Nomor Induk Pegawai</Form.Label>
                            <Form.Control type="number" placeholder="Masukkan nomor induk pegawai Anda" defaultValue={accountData.nip} disabled />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Mata Pelajaran</Form.Label>
                            <Form.Control type="text" placeholder="Masukkan mata pelajaran Anda" defaultValue={accountData.mata_pelajaran} onChange={(e) => setMataPelajaranValue(e.target.value)} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Sekolah</Form.Label>
                            <Form.Control type="text" placeholder="Masukkan sekolah Anda" defaultValue={accountData.sekolah} onChange={(e) => setSekolahValue(e.target.value)} />
                        </Form.Group>

                        <Button type="submit" disabled={isLoading}>{isLoading && <Spinner animation="border" size="sm" className="me-2" />}Simpan</Button>
                    </form>
                </main>
            </Container>
        </section>
    )
}

export default Settings