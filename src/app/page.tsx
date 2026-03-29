"use client";

import { useState } from "react";
import { generateText } from "ai";
import { deepseek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return deepseek("deepseek-chat");
}

type Jurisdiction = "federal_circuit" | "state_appellate" | "state_trial" | "supreme_court";
type IssueArea = "constitutional" | "tort" | "contract" | "criminal" | "administrative" | "civil_rights" | "property";

export default function CourtResearchPage() {
  const [jurisdiction, setJurisdiction] = useState<Jurisdiction>("federal_circuit");
  const [issueArea, setIssueArea] = useState<IssueArea>("constitutional");
  const [factPattern, setFactPattern] = useState("");
  const [question, setQuestion] = useState("");
  const [preferredCourts, setPreferredCourts] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!factPattern.trim()) {
      setError("Please provide a fact pattern description.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const { text } = await generateText({
        model: getDeepSeekClient(),
        prompt: `You are an expert legal researcher and appellate attorney. Conduct comprehensive legal research and produce a structured legal memo.

JURISDICTION: ${jurisdiction}
ISSUE AREA: ${issueArea}
PREFERRED COURTS: ${preferredCourts || "Any relevant court"}
QUESTION PRESENTED: ${question || "Not specified"}
FACT PATTERN:
${factPattern}

Produce a comprehensive legal research memo with ALL of the following sections:

## 1. ISSUE STATEMENT
- Precise legal question presented
- Key facts relevant to the issue
- How the issue has been framed by courts

## 2. RULE STATEMENTS (BLACK LETTER LAW)
- The established legal rule(s) applicable to this issue
- Constitutional, statutory, or common law basis
- How courts have articulated the rule

## 3. CASE ANALYSIS (3-5 KEY PRECEDENTS)
For each case, provide:
- Case name and citation
- Facts (brief, relevant to this issue)
- Holding
- Reasoning and legal analysis
- How it applies to your fact pattern
- Key quotes

## 4. APPLICATION TO FACTS
- How the precedents apply to the specific facts presented
- Analogical reasoning — why facts are similar/different
- Counterarguments and distinguishing factors

## 5. CIRCUIT/SPLIT ANALYSIS
- Is there a split among circuits on this issue?
- How have different courts ruled?
- Which approach is more persuasive and why

## 6. STRATEGY RECOMMENDATIONS
- Best arguments to make
- How to frame the issue favorably
- Pre-trial or pre-hearing motions to consider

## 7. COUNTERARGUMENTS AND RISKS
- Strongest counterarguments to your position
- Weaknesses in the favorable precedents
- Risks in litigation strategy

## 8. KEY CITATIONS
- Leading cases
- Law review articles (if relevant)
- Statutory references
- Secondary sources

Be precise, cite accurately (even if illustrative), and provide genuinely useful legal analysis.`,
      });
      setOutput(text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred generating the memo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white">Court Ruling Research & Case Similarity Finder</h1>
          </div>
          <p className="text-gray-400 text-sm">Describe a legal issue and get a structured legal research memo with relevant precedents, holdings, and strategic analysis.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Jurisdiction</label>
              <select
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value as Jurisdiction)}
                className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
              >
                <option value="federal_circuit">Federal Circuit Court</option>
                <option value="supreme_court">U.S. Supreme Court</option>
                <option value="state_appellate">State Appellate Court</option>
                <option value="state_trial">State Trial Court</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Legal Issue Area</label>
              <select
                value={issueArea}
                onChange={(e) => setIssueArea(e.target.value as IssueArea)}
                className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
              >
                <option value="constitutional">Constitutional Law</option>
                <option value="civil_rights">Civil Rights</option>
                <option value="tort">Tort Law</option>
                <option value="contract">Contract Law</option>
                <option value="criminal">Criminal Law</option>
                <option value="administrative">Administrative Law</option>
                <option value="property">Property Law</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Preferred Courts (optional)</label>
            <input
              type="text"
              value={preferredCourts}
              onChange={(e) => setPreferredCourts(e.target.value)}
              placeholder="e.g., 9th Circuit, NY Court of Appeals, California Supreme Court"
              className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Specific Question Presented (optional)</label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g., Does the First Amendment protect anonymous political speech on social media platforms?"
              className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Fact Pattern Description <span className="text-red-400">*</span></label>
            <textarea
              value={factPattern}
              onChange={(e) => setFactPattern(e.target.value)}
              placeholder="Describe the facts of your case in detail. Include parties involved, events, dates, and any relevant circumstances that will help identify applicable precedents..."
              rows={10}
              className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono text-sm"
              required
            />
          </div>

          {error && (
            <div className="bg-red-900/20 border border-red-500/40 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Conducting Legal Research...
              </span>
            ) : "Generate Legal Research Memo"}
          </button>
        </form>

        {output && (
          <div className="bg-[#0f0f1a] border border-purple-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-purple-300">Legal Research Memo</h2>
              <button
                onClick={() => navigator.clipboard.writeText(output)}
                className="text-sm text-purple-400 hover:text-purple-300 border border-purple-500/30 px-3 py-1 rounded-lg transition-colors"
              >
                Copy
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-sm text-gray-200 font-mono leading-relaxed">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
