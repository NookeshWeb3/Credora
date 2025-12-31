import { createWalletClient, custom } from 'viem';
import { sepolia } from 'viem/chains';
// Import the artifact directly. Vite will bundle the JSON.
import artifact from '../backend/artifacts/contracts/ContributorRewards.sol/ContributorRewards.json';

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Default Hardhat deployment address

// Define Localhost Chain
const localhost = {
    ...sepolia,
    id: 31337,
    name: 'Localhost',
    network: 'localhost',
    rpcUrls: {
        default: { http: ['http://127.0.0.1:8545'] },
        public: { http: ['http://127.0.0.1:8545'] },
    },
};

const connectBtn = document.getElementById('connectBtn');
const walletText = document.getElementById('walletText');
const scoreValue = document.getElementById('scoreValue');
const resultSection = document.getElementById('resultSection');
const githubBtn = document.getElementById('githubBtn');

// Basic Wallet Connection
connectBtn.addEventListener('click', async () => {
    if (typeof window.ethereum !== 'undefined') {
        try {
            const client = createWalletClient({
                chain: localhost,
                transport: custom(window.ethereum)
            });

            const [address] = await client.requestAddresses();
            walletText.innerText = `${address.slice(0, 6)}...${address.slice(-4)}`;
            console.log('Connected:', address);

            // Show demo results
            resultSection.style.display = 'block';

        } catch (error) {
            console.error(error);
            alert('Failed to connect wallet');
        }
    } else {
        alert('Please install a wallet extension like MetaMask/Rabby');
    }
});

// GitHub Button Logic (Mock for MVP)
if (githubBtn) {
    githubBtn.addEventListener('click', () => {
        // Mock authentication simulation
        const width = 600;
        const height = 600;
        const left = (window.innerWidth - width) / 2;
        const top = (window.innerHeight - height) / 2;

        // In a real app, this would redirect to GitHub OAuth
        const popup = window.open('https://github.com/login', 'GitHub Login', `width=${width},height=${height},top=${top},left=${left}`);

        // Simulating a successful login after a delay
        setTimeout(() => {
            if (popup) popup.close();
            alert("GitHub Account 'DevUser123' Successfully Verified!");
            // Optionally update UI to show connected state
            githubBtn.innerText = "GitHub Verified: DevUser123";
            githubBtn.disabled = true;
            githubBtn.classList.add('verified');
        }, 3000);
    });
}

console.log("Credora App Initialized");
