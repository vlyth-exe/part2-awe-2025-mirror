import LoginForm from "./_components/LoginForm";

export default function LoginPage() {
    return (
        <div
            style={{ maxWidth: "400px", margin: "100px auto", padding: "20px" }}
        >
            <h1>Login to SynapseVLE</h1>
            <hr style={{ margin: "20px 0" }} />
            <LoginForm />
        </div>
    );
}
