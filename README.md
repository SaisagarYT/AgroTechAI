# AgroTech AI: Smart Crop Doctor & Government Scheme Finder

## **Description**
> AgroTech AI aims to assist farmers by developing a digital tool, Smart Crop Doctor & Government Scheme Finder, that addresses common agricultural issues. The project targets key problems such as crop disease misdiagnosis and the complexity of accessing government agricultural schemes.

> AgroTech AI will allow farmers to upload images of diseased crops or describe symptoms. The system uses AI to identify diseases and recommend scientific treatments. It also matches farmers with relevant government schemes by analyzing information from PDF documents. Core features include:

1. Image Analysis: Detects crop diseases from uploaded images using AI.
2. Scientific Treatment Retrieval: Offers precise treatments through a database search.
3. Government Scheme Eligibility: Scans documents to match farmers with eligible schemes.
4. Voice Interaction: Supports queries through voice to cater to farmers unfamiliar with typing.
5. Market Trends: Summarizes market news for specific crops.

The project will use a React frontend and a Node.js backend, with MongoDB to manage farmer data. AI models will handle tasks like image recognition and simplifying technical language. Constraints include using a small dataset and English UI, with potential expansions like weather alerts and a community forum.
## **Target Users**

**Farmers**: Who need quick disease diagnosis and scheme info.

**Agri-Consultants** (Sahayaks): Helping farmers in rural centers.

**Students/Researchers**: Studying plant pathology.

## **Features**
1) Multimodal "Crop Doctor" (Image Analysis)
2) Scientific Treatment Retrieval (RAG)
3) Govt Scheme Eligibility Matcher
4) Voice-to-Text Interaction
5) Market Trend Summarizer

## **High-Level System Architecture**
**Frontend (React)**: A mobile-responsive design with large buttons (for accessibility), an Image Upload/Camera view, and a "Voice Record" button.<br>

**Backend (Node.js + Express)**: APIs for handling image uploads to Gemini, text processing, and vector search.
<br>

**Database (MongoDB Atlas)**:
Stores: Farmer Profiles, Past Diagnosis History, and Saved Schemes.
<br>
Vector Database (Pinecone):
* Stores: Embeddings of Crop Pathology Manuals and Government Scheme Guidelines.
<br>

**AI Engine (Google AI Studio - Gemini)**:
* Used for: Image recognition (Vision Pro model), RAG retrieval, and simplifying complex scheme language into local dialect (English/Hindi).

## **AI & RAG Workflow Explanation**

### Phase A: Knowledge Base Ingestion

### Source
- Downloaded PDFs:
  - *Handbook of Horticulture*
  - *Government Schemes 2025*

### Chunking
- **Handbook of Horticulture**
  - Split by **Crop Name**
  - Split by **Disease**
- **Government Schemes 2025**
  - Split by **Eligibility Criteria**

### Embedding
- Each text chunk is converted into vector embeddings using **Gemini Embeddings**.

### Storage
- Vectors are stored in **Pinecone** with metadata.
- Example metadata:
  ```json
  {
    "crop": "Tomato",
    "type": "Disease"
  }

### Phase B: The Crop Doctor Flow (Multimodal + RAG)

1) **User Action**: Uploads photo of a yellowing leaf.<br>
2) **Visual Analysis**: Node.js sends image to Gemini Vision.<br>
3) **Result**: Gemini responds: "This looks like Nitrogen Deficiency."<br>
4) **Retrieval (RAG)**: System takes "Nitrogen Deficiency" and queries Pinecone.<br>
5) **Augmentation**:<br>
    * Context: (Retrieved text from Handbook: "For Nitrogen deficiency, apply Urea N46...").<br>
    * Task: "Explain the treatment in simple steps for a farmer."

**Generation**: Gemini outputs: "**Your plant lacks Nitrogen. Mix 5g of Urea per liter of water and spray it.**"

## **Expected Learning Outcomes**
**Multimodal AI**: Handling Images + Text in a single workflow (Vision Models).<br>
**Accessibility Design**: Integrating Voice-to-Text for non-tech-savvy users.<br>
**Complex RAG**: Filtering vector searches (e.g., searching for "Subsidies" vs "Diseases").<br>
**Localization**: Using Prompt Engineering to ask the AI to reply in "Simple English" or translate the advice.

## **Constraints & Assumptions**
**Language**: For the workshop, stick to English for the UI, but you can ask the AI to output the advice in Hindi/Regional language if you want to show off.<br>
**Data**: Use a small dataset (e.g., just 3 crops: Tomato, Potato, Cotton) to keep the database manageable.<br>
**Schemes**: Pick 5 popular schemes (PM-Kisan, Fasal Bima Yojana, etc.) to seed the vector DB.

## **Project Setup**
## Frontend
```
npm install
```
```
npm run dev
```
## Backend

```
npm install
```

```
npm run dev
```



