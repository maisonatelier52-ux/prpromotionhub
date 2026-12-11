import type { Metadata } from "next";
import PolicyPage from "@/component/PolicyPage";
export const metadata: Metadata = {
  "title": "Frequently Asked Questions",
  "description": "How to read our reporting, verify cited sources, and submit editorial corrections.",
  "alternates": {
    "canonical": "/faq/"
  }
};
export default function Page() { return <PolicyPage title="Frequently Asked Questions" intro="How to read our reporting, verify cited sources, and submit editorial corrections." sections={[
  {
    "heading": "What does PR Promotion Hub cover?",
    "paragraphs": [
      "PR Promotion Hub publishes sourced reporting, research briefings, and executive analysis across public relations, finance, technology, leadership, research & guides, and profiles."
    ]
  },
  {
    "heading": "Are posts about current affairs live updates?",
    "paragraphs": [
      "No. The context date shows the period addressed by a post’s sources. The archive and revision dates record publication history and editing. Consult current sources when conditions, prices or rules may have changed."
    ]
  },
  {
    "heading": "Who writes the posts?",
    "paragraphs": [
      "The current collection uses AI-assisted research and writing under the PR Promotion Hub organization byline. No named human reporter, expert reviewer or interview process is implied."
    ]
  },
  {
    "heading": "Why do some older URLs look like news headlines?",
    "paragraphs": [
      "Existing links were retained so earlier bookmarks continue to work. The visible title and content label describe the current post. Notes explain material changes to earlier claims."
    ]
  },
  {
    "heading": "How can I suggest a correction?",
    "paragraphs": [
      "Use the contact details with the post URL, the exact statement and supporting evidence. Email links open your email application. The blog does not have a working comment-submission service in this edition."
    ]
  }
]} />; }

