
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB Atlas Connection
const MONGO_URI = process.env.MONGO_URI;

app.use(cors());
app.use(express.json());

// =================================
// 1. USER SCHEMA AND MODEL
// =================================

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["User", "Admin"],
        default: "User"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const User = mongoose.model("User", userSchema);

// =================================
// 2. WASTE REPORT SCHEMA AND MODEL
// =================================

const wasteReportSchema = new mongoose.Schema({
    area: {
        type: String,
        required: true
    },
    landmark: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
        minlength: 10
    },
    wasteType: {
        type: String,
        enum: ["Household", "Plastic", "Construction", "Other"],
        required: true
    },
    status: {
        type: String,
        enum: ["Reported", "In Progress", "Collected"],
        default: "Reported"
    },
    date: {
        type: Date,
        default: Date.now
    }
});

const WasteReport = mongoose.model("WasteReport", wasteReportSchema);

// =================================
// 3. USER REGISTER API
// =================================

app.post("/api/auth/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must contain at least 6 characters"
            });
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const newUser = new User({
            name,
            email,
            password,
            role: "User"
        });

        await newUser.save();

        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// =================================
// 4. USER LOGIN API
// =================================

app.post("/api/auth/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user || password !== user.password) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        res.json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// =================================
// 5. CREATE WASTE REPORT API
// =================================

app.post("/api/reports", async (req, res) => {
    try {
        const { area, landmark, description, wasteType } = req.body;

        const report = new WasteReport({
            area,
            landmark,
            description,
            wasteType
        });

        await report.save();

        res.status(201).json({
            message: "Waste report submitted successfully",
            report
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// =================================
// 6. VIEW MY REPORTS API
// =================================

app.get("/api/reports/my", async (req, res) => {
    try {
        const reports = await WasteReport.find();

        res.json(reports);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// =================================
// 7. VIEW ALL REPORTS API
// =================================

app.get("/api/reports", async (req, res) => {
    try {
        const filter = {};

        if (req.query.status) {
            filter.status = req.query.status;
        }

        const reports = await WasteReport.find(filter);

        const totalReports = await WasteReport.countDocuments();
        const reported = await WasteReport.countDocuments({
            status: "Reported"
        });
        const inProgress = await WasteReport.countDocuments({
            status: "In Progress"
        });
        const collected = await WasteReport.countDocuments({
            status: "Collected"
        });

        res.json({
            totalReports,
            reported,
            inProgress,
            collected,
            reports
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// =================================
// 8. EDIT WASTE REPORT API
// =================================

app.put("/api/reports/:id", async (req, res) => {
    try {
        const { area, landmark, description, wasteType } = req.body;

        const report = await WasteReport.findByIdAndUpdate(
            req.params.id,
            {
                area,
                landmark,
                description,
                wasteType
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        res.json({
            message: "Report updated successfully",
            report
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// =================================
// 9. DELETE WASTE REPORT API
// =================================

app.delete("/api/reports/:id", async (req, res) => {
    try {
        const report = await WasteReport.findByIdAndDelete(
            req.params.id
        );

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        res.json({
            message: "Report deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// =================================
// 10. UPDATE REPORT STATUS API
// =================================

app.patch("/api/reports/:id/status", async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Reported", "In Progress", "Collected"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const report = await WasteReport.findByIdAndUpdate(
            req.params.id,
            { status },
            {
                new: true,
                runValidators: true
            }
        );

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        res.json({
            message: "Report status updated successfully",
            report
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// =================================
// 11. HOME ROUTE
// =================================

app.get("/", (req, res) => {
    res.send("Smart Waste Management Backend Running");
});

// =================================
// 12. START SERVER
// =================================

if (!MONGO_URI) {
    console.log("MongoDB URI is missing. Add MONGO_URI in Render Environment.");
    process.exit(1);
}

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
        process.exit(1);
    });
