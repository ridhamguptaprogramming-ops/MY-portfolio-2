import React from "react";
import { File, Folder, Tree } from "@/components/ui/file-tree";
import { Highlighter } from "@/components/ui/highlighter";
import { Award } from "lucide-react";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="w-full bg-white text-black py-16 md:py-24"
    >
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="inline-block text-3xl sm:text-4xl md:text-5xl font-bold font-pixel">
            <Highlighter action="underline" color="#FFD700">
              Certifications 🎖️
            </Highlighter>
          </h2>

          <p className="mt-6 text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            A collection of my professional certifications and learning
            achievements in software development, technology, and open science.
          </p>
        </div>

        {/* Certifications Container */}
        <div className="max-w-2xl mx-auto">
          <div className="relative rounded-2xl border-2 border-gray-200 bg-white p-4 sm:p-6 md:p-8 shadow-sm hover:shadow-lg transition-all duration-300">
            
            {/* Card Header */}
            <div className="flex items-center gap-3 mb-6 pb-5 border-b border-gray-200">
              <div className="p-3 rounded-xl bg-yellow-100">
                <Award className="w-6 h-6 text-yellow-700" />
              </div>

              <div>
                <h3 className="text-lg font-bold">
                  My Credentials
                </h3>
                <p className="text-sm text-gray-500">
                  2 Certifications • 2 Organizations
                </p>
              </div>
            </div>

            {/* File Tree */}
            <div className="w-full overflow-x-auto">
              <Tree
                className="w-full rounded-lg bg-white text-black"
                initialExpandedItems={[
                  "certifications",
                  "nasa",
                  "ibm",
                ]}
              >
                <Folder
                  element="My Certifications"
                  value="certifications"
                >
                  {/* NASA Certifications */}
                  <Folder element="NASA" value="nasa">
                    <File value="nasa-open-science-101">
                      <span className="text-sm md:text-base font-medium">
                        NASA Open Science 101
                      </span>
                    </File>
                  </Folder>

                  {/* IBM Certifications */}
                  <Folder element="IBM" value="ibm">
                    <File value="ibm-full-stack-development">
                      <span className="text-sm md:text-base font-medium">
                        Project Based Learning - FSD
                      </span>
                    </File>
                  </Folder>
                </Folder>
              </Tree>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-5 border-t border-gray-200">
              <p className="text-sm text-gray-500 text-center">
                Continuously learning, building, and growing as a developer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}