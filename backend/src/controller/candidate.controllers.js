import { Candidate } from "../model/candidate.model";

export const createCandidate = async (req, res) => {
    const { name, email, address, phone, resumeUrl } = req.body;
    try {
        if (!name || !email || !address || !phone || !resumeUrl) {
            return res.status(400).json({ msg: "All fields are required" });
        }
        const existingCandidate = await Candidate.findOne({ email });
        if (existingCandidate) {
            return res.status(400).json({ msg: "Candidate with this email already exists" });
        }
        const newCandidate = await Candidate.create({
            name,
            email,
            address,
            phone,
            resumeUrl
        });
        return res.status(201).json({ msg: "Candidate created successfully", candidate: newCandidate });
    } catch (error) {
        return res.status(500).json({ msg: "Server error" });
    }
};

export const getAllCandidates = async (req, res) => {
    try {
        const candidates = await Candidate.find().populate('appliedJobs');
        return res.status(200).json({ candidates });
    } catch (error) {
        return res.status(500).json({ msg: "Server error" });
    }
};

export const getCandidateById = async (req, res) => {
    const { id } = req.params;
    try {
        const candidate = await Candidate.findById(id).populate('appliedJobs');
        if (!candidate) {
            return res.status(404).json({ msg: "Candidate not found" });
        }
        return res.status(200).json({ candidate });
    }
    catch (error) {
        return res.status(500).json({ msg: "Server error" });
    }
};