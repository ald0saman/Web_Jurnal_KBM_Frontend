import "./Dashboard.style.css";

// React
import { useEffect, useState } from "react";

// React Bootstrap Icons
import * as Icon from "react-bootstrap-icons";

// React Bootstrap
import { Container, Button, Modal, Form, Spinner } from "react-bootstrap";

// React Router Dom
import { useNavigate } from "react-router-dom";

// Axios
import axios from "axios";

// Sweet Alert
import Swal from "sweetalert2";

const PageDashboard = () => {
    const navigate = useNavigate();

    const [isPageLoading, setIsPageLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const [accessToken, setAccessToken] = useState([]);
    const [accountData, setAccountData] = useState([]);

    // Modal Download Jurnal
    const [downloadJurnalShow, setDownloadJurnalShow] = useState(false);

    const handleDownloadJurnalClose = () => {
        setDownloadJurnalShow(false);
        // 
        setJurnalBulanValue("");
        setJurnalTahunValue(0);
        setJurnalErrorMessage("");

        setSemesterValue("");
        setSemesterErrorMessage("");

        setTahunAwalValue(0);
        setTahunAkhirValue(0);
        setTahunErrorMessage("");
        // 
        return 1;
    };
    
    const handleDownloadJurnalShow = () => {
        setDownloadJurnalShow(true);
        // 
        setJurnalBulanValue("");
        setJurnalTahunValue(0);
        setJurnalErrorMessage("");

        setSemesterValue("");
        setSemesterErrorMessage("");

        setTahunAwalValue(0);
        setTahunAkhirValue(0);
        setTahunErrorMessage("");
        // 
        return 1;
    };
    // End of Modal Download Jurnal

    // Download Jurnal Form
    const [jurnalBulanValue, setJurnalBulanValue] = useState(0);
    const [jurnalTahunValue, setJurnalTahunValue] = useState(0);
    const [jurnalErrorMessage, setJurnalErrorMessage] = useState("");

    const [semesterValue, setSemesterValue] = useState("");
    const [semesterErrorMessage, setSemesterErrorMessage] = useState("");

    const [tahunAwalValue, setTahunAwalValue] = useState(0);
    const [tahunAkhirValue, setTahunAkhirValue] = useState(0);
    const [tahunErrorMessage, setTahunErrorMessage] = useState("");
    // End of Download Jurnal Form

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

    const handleUnduhJurnal = async () => {
        if (isLoading) return 1;

        setJurnalErrorMessage(""); setSemesterErrorMessage(""); setTahunErrorMessage("");

        if (jurnalBulanValue === "" || jurnalBulanValue.length === 0 || jurnalBulanValue === null || jurnalBulanValue === undefined) {
            return setJurnalErrorMessage("Silakan pilih bulan terlebih dahulu!");
        } else if (jurnalTahunValue === "" || jurnalTahunValue === 0 || jurnalTahunValue === null || jurnalTahunValue === undefined) {
            return setJurnalErrorMessage("Silakan isi tahun terlebih dahulu!");
        } else if (semesterValue === "" || semesterValue.length === 0 || semesterValue === null || semesterValue === undefined) {
            return setSemesterErrorMessage("Silakan pilih semester terlebih dahulu!");
        } else if (tahunAwalValue === "" || tahunAwalValue === 0 || tahunAwalValue === null || tahunAwalValue === undefined) {
            return setTahunErrorMessage("Silahkan isi tahun awal pembelajaran terlebih dahulu!");
        } else if (tahunAkhirValue === "" || tahunAkhirValue === 0 || tahunAkhirValue === null || tahunAkhirValue === undefined) {
            return setTahunErrorMessage("Silahkan isi tahun akhir pembelajaran terlebih dahulu!");
        }

        setIsLoading(true);
        
        axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
        axios.defaults.headers.common['Accept'] = 'application/json';
        await axios.get(`${process.env.REACT_APP_API_URL}/api/jurnal/download/${accountData.nip}/${jurnalBulanValue}/${jurnalTahunValue}/${semesterValue}/${tahunAwalValue} - ${tahunAkhirValue}`).then(() => {
            setIsLoading(false);
            // 
            handleDownloadJurnalClose();
        }).catch(() => {
            setIsLoading(false);
            // 
            handleDownloadJurnalClose();
            // 
            return Swal.fire({
                title: "Oops!",
                text: "Something went wrong, please try again later.",
                icon: "error"
            });
        });
        return 1;
    }

    if (!isPageLoading) return (
        <section id="dashboard" className="dashboard">
            <Container>
                <div className="box-user">
                    <div className="image">
                        <img src={`${process.env.REACT_APP_API_URL}/storage/profile-picture/${accountData.foto_profil || "User_Profile.png"}`} alt=""/>
                    </div>
                    <div className="profile">
                        <h5>{accountData.nama || `User #${accountData.id}`}</h5>
                        <hr size="5" color="white" />
                        <p>{accountData.nip}</p>
                    </div>
                </div>
                <div className="box-menu">
                    <div className="row row-cols-3">
                        <div className="col d-flex flex-column align-items-center justify-content-center">
                            <Button onClick={() => navigate("/jurnal/buat")}>
                                <Icon.PlusLg size={30} />
                            </Button>
                            <p>Buat Jurnal</p>
                        </div>
                        <div className="col d-flex flex-column align-items-center justify-content-center">
                            <Button onClick={() => navigate("/jurnal/lihat")}>
                                <Icon.Eye size={30} />
                            </Button>
                            <p>Lihat Jurnal</p>
                        </div>
                        <div className="col d-flex flex-column align-items-center justify-content-center">
                            <Button onClick={handleDownloadJurnalShow}>
                                <Icon.Download size={30} />
                            </Button>
                            <p>Unduh Jurnal</p>
                        </div>
                        <div className="col d-flex flex-column align-items-center justify-content-center">
                            <Button onClick={() => navigate("/user/settings")}>
                                <Icon.Gear size={30} />
                            </Button>
                            <p>Settings</p>
                        </div>
                    </div>
                </div>
            </Container>

            {/* Modal Download Jurnal */}
            <Modal show={downloadJurnalShow} onHide={handleDownloadJurnalClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Unduh Jurnal</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form.Group className="formJurnal">
                        <Form.Label>Jurnal</Form.Label>
                        <div>
                            <Form.Select onChange={(e) => setJurnalBulanValue(e.target.value)}>
                                <option disabled selected>Pilih bulan</option>
                                <option value="1">Januari</option>
                                <option value="2">Februari</option>
                                <option value="3">Maret</option>
                                <option value="4">April</option>
                                <option value="5">Mei</option>
                                <option value="6">Juni</option>
                                <option value="7">Juli</option>
                                <option value="8">Agustus</option>
                                <option value="9">September</option>
                                <option value="10">Oktober</option>
                                <option value="11">November</option>
                                <option value="12">Desember</option>
                            </Form.Select>
                            <Form.Control type="number" placeholder="Isi tahun" onChange={(e) => setJurnalTahunValue(e.target.value)} />
                        </div>
                        <Form.Text className="text-danger">{jurnalErrorMessage}</Form.Text>
                    </Form.Group>
                    <Form.Group className="formSemester">
                        <Form.Label>Semester</Form.Label>
                        <Form.Select onChange={(e) => setSemesterValue(e.target.value)}>
                            <option disabled selected>Pilih semester</option>
                            <option value="Ganjil">Ganjil</option>
                            <option value="Genap">Genap</option>
                        </Form.Select>
                        <Form.Text className="text-danger">{semesterErrorMessage}</Form.Text>
                    </Form.Group>
                    <Form.Group className="formTahunPembelajaran">
                        <Form.Label>Tahun Pembelajaran</Form.Label>
                        <div>
                            <Form.Control type="number" placeholder="Tahun awal" onChange={(e) => setTahunAwalValue(e.target.value)} />
                            <Form.Control type="number" placeholder="Tahun akhir" onChange={(e) => setTahunAkhirValue(e.target.value)} />
                        </div>
                        <Form.Text className="text-danger">{tahunErrorMessage}</Form.Text>
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="primary" onClick={handleUnduhJurnal} disabled={isLoading}>{isLoading && <Spinner animation="border" size="sm" className="me-2" />}Unduh</Button>
                </Modal.Footer>
            </Modal>
            {/* End of Modal Download Jurnal */}
        </section>
    );
};

export default PageDashboard;