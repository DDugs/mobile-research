'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Menu, X, Shield, Code, Lock, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const slides = [
  {
    id: 'title',
    title: 'Android Application Security Hardening',
    type: 'title',
    content: {
      subtitle: 'Comprehensive Technical Report',
      project: 'Android Application Hardening',
      team: 'HelloWorld',
      authors: 'Yatharth Tyagi, Dhruv Vishesh Gupta',
      date: 'July 28, 2025',
      version: '1.0'
    }
  },
  {
    id: 'overview',
    title: 'Project Overview',
    type: 'content',
    icon: Shield,
    content: {
      subtitle: 'Addressing Mobile Security Threats',
      points: [
        'Mobile applications face increasing security threats including reverse engineering, tampering, and data extraction',
        'Android applications are particularly susceptible due to APK packaging format and Dalvik/ART runtime nature',
        'Multi-faceted project developing automated tools for hardening Android Application Packages (APKs)',
        'Three core tasks addressing different layers of application security'
      ]
    }
  },
  {
    id: 'core-tasks',
    title: 'Three Core Security Tasks',
    type: 'content',
    icon: Code,
    content: {
      subtitle: 'Comprehensive Security Approach',
      tasks: [
        {
          number: '01',
          title: 'Static Analysis Foundation',
          description: 'Building robust Smali parser for Abstract Syntax Tree (AST) creation',
          color: 'bg-blue-500'
        },
        {
          number: '02',
          title: 'Asset Protection',
          description: 'Developing pipeline to encrypt assets and inject custom decryption logic',
          color: 'bg-green-500'
        },
        {
          number: '03',
          title: 'Integrity Protection',
          description: 'Implementing anti-tampering mechanisms at APK file format level',
          color: 'bg-purple-500'
        }
      ]
    }
  },
  {
    id: 'objectives',
    title: 'Primary Objectives',
    type: 'content',
    icon: Zap,
    content: {
      subtitle: 'Project Goals and Deliverables',
      points: [
        'Create foundational library for parsing and manipulating Smali code with high fidelity',
        'Design and implement automated system for encrypting sensitive assets within APK',
        'Introduce runtime decryption logic seamlessly into target application',
        'Develop low-level anti-tampering techniques interfering with standard reverse engineering tools',
        'Integrate components into cohesive workflow for producing hardened, functionally-equivalent APKs'
      ]
    }
  },
  {
    id: 'task1-intro',
    title: 'Task 1: Smali Parser & AST Builder',
    type: 'section',
    icon: Code,
    content: {
      subtitle: 'Foundation for Code Analysis and Transformation',
      description: 'Building the cornerstone for sophisticated code-level transformations through robust Smali parsing'
    }
  },
  {
    id: 'smali-overview',
    title: 'Understanding Smali & Dalvik Bytecode',
    type: 'content',
    content: {
      subtitle: 'The Foundation of Android Reverse Engineering',
      points: [
        'Smali is assembly language for Dalvik Virtual Machine (DVM) and Android Runtime (ART)',
        'Java/Kotlin source code → Dalvik bytecode → .dex (Dalvik Executable) files',
        'Smali provides human-readable, one-to-one representation of bytecode',
        'Essential for Android reverse engineering and security analysis',
        'Enables direct analysis and modification of compiled application logic'
      ]
    }
  },
  {
    id: 'antlr-rationale',
    title: 'Why ANTLR for Parsing?',
    type: 'content',
    content: {
      subtitle: 'Choosing the Right Tool for Complex Grammar',
      points: [
        'Robustness: Powerful parser generator handling complex grammars efficiently',
        'Maintainability: Formal grammar files (.g4) separate logic from implementation',
        'Language Support: Generates parsers in multiple languages including Python',
        'Existing Resources: Google maintains official ANTLR grammar files for Smali',
        'Abstract Syntax Tree (AST) provides ideal structured representation for code manipulation'
      ]
    }
  },
  {
    id: 'grammar-implementation',
    title: 'Grammar Definition & Implementation',
    type: 'content',
    content: {
      subtitle: 'Leveraging Google\'s Official Smali Grammar',
      components: [
        {
          name: 'SmaliLexer.g4',
          description: 'Defines language tokens - keywords (.class, .method), identifiers, registers (v0, p1), literals, operators'
        },
        {
          name: 'SmaliParser.g4',
          description: 'Defines rules for combining tokens into valid syntactic structures like class definitions, method declarations, instructions'
        }
      ],
      command: 'antlr4 -Dlanguage=Python3 SmaliLexer.g4 SmaliParser.g4'
    }
  },
  {
    id: 'ast-listener',
    title: 'SmaliASTListener Implementation',
    type: 'content',
    content: {
      subtitle: 'Building Custom AST from Parse Tree',
      attributes: [
        'self.class_directives: Store top-level class directives',
        'self.methods: Store all parsed methods',
        'self.current_method_data: Data for currently parsing method',
        'self.current_block: Current basic block within method',
        'self.label_map: Mapping labels to blocks for control flow'
      ],
      methods: [
        'enterSMethod: Initialize method parsing',
        'exitSMethod: Finalize method data',
        'enterInstruction: Process each Smali instruction'
      ]
    }
  },
  {
    id: 'ast-structure',
    title: 'AST Structure & JSON Representation',
    type: 'content',
    content: {
      subtitle: 'Human-readable, Language-agnostic Format',
      structure: {
        root: 'Smali file represented as root object',
        keys: [
          'class_directives: Array of file-level directives',
          'methods: Array of method objects'
        ],
        method: [
          'name: Full method signature',
          'registers: Number of local registers',
          'locals: Number of parameter registers',
          'blocks: Array of basic block objects'
        ],
        block: [
          'label: Starting label of block',
          'instructions: Array of Smali instruction strings',
          'directives: Block-specific directives'
        ]
      }
    }
  },
  {
    id: 'task1-results',
    title: 'Task 1: Results & Achievements',
    type: 'content',
    content: {
      subtitle: 'Successful Foundation Implementation',
      achievements: [
        'Robust and accurate Smali parser using ANTLR and Python',
        'Parse any valid Smali file into structured JSON representation',
        'Reconstruct original file from JSON representation with perfect fidelity',
        '90% accuracy rate handling wide variety of real-world Smali files',
        'Provides fundamental building block for subsequent code analysis and modification tasks'
      ],
      challenges: [
        'Initial Java tooling proved cumbersome - switched to Python for flexibility',
        'Smali grammar complexity - leveraged official Google grammar',
        'Importance of well-defined AST as cornerstone for program transformation'
      ]
    }
  },
  {
    id: 'task2-intro',
    title: 'Task 2: APK Asset Encryption & Runtime Decryption',
    type: 'section',
    icon: Lock,
    content: {
      subtitle: 'Protecting Sensitive Application Assets',
      description: 'Automated pipeline for encrypting assets and injecting runtime decryption logic'
    }
  },
  {
    id: 'asset-protection-overview',
    title: 'Asset Protection Pipeline Overview',
    type: 'content',
    content: {
      subtitle: 'Comprehensive Asset Security Solution',
      problem: 'Android applications often package sensitive data (API keys, config files, proprietary models) directly in assets directory - trivial to extract with ZIP utilities',
      solution: [
        'Decompile target APK',
        'Identify and encrypt specified asset files',
        'Generate custom Java code for runtime decryption',
        'Inject new code into application\'s Smali representation',
        'Patch existing Smali code to redirect asset access calls',
        'Rebuild and sign modified APK'
      ]
    }
  },
  {
    id: 'system-requirements',
    title: 'System Requirements & Dependencies',
    type: 'content',
    content: {
      subtitle: 'Tools and Libraries Required',
      tools: [
        'Java Development Kit (JDK): Compile dynamically generated Java decryption code',
        'Android SDK Build Tools: d8 (Java .class to .dex), baksmali (.dex to Smali)',
        'APKTool: Industry-standard APK decompiling and rebuilding',
        'ubersigner.jar: APK signing utility'
      ],
      libraries: [
        'pycryptodome: Robust, high-level cryptography library for AES-256 encryption'
      ]
    }
  },
  {
    id: 'modular-architecture',
    title: 'Modular Architecture Design',
    type: 'content',
    content: {
      subtitle: 'Clean, Maintainable Component Structure',
      modules: [
        {
          name: 'main.py',
          role: 'Orchestrator',
          description: 'Entry point, handles CLI arguments, coordinates other modules'
        },
        {
          name: 'decompiler.py / apk_builder.py',
          role: 'APK Management',
          description: 'Wrapper around apktool for decompiling and rebuilding'
        },
        {
          name: 'asset_manager.py / asset_encryptor.py',
          role: 'Asset Processing',
          description: 'Asset scanning, AES-256 encryption with secure key generation'
        },
        {
          name: 'java_source_builder.py / smali_patcher.py',
          role: 'Code Injection',
          description: 'Dynamic Java code generation and Smali patching'
        },
        {
          name: 'manifest_editor.py',
          role: 'Manifest Handling',
          description: 'Intelligent AndroidManifest.xml modification'
        }
      ]
    }
  },
  {
    id: 'encryption-details',
    title: 'AES-256 Asset Encryption Implementation',
    type: 'content',
    content: {
      subtitle: 'Secure Cryptographic Protection',
      details: [
        'AES-256 in CBC mode for balance of security and performance',
        'Unique 16-byte IV generated for each encryption',
        'IV prepended to ciphertext for decryption retrieval',
        'pycryptodome library simplifies implementation',
        'Standard practice eliminates need for separate IV channel'
      ],
      classes: [
        'SecureAssetManager: Core decryption logic with embedded AES key',
        'SecureWebView: Placeholder for WebView.loadUrl() interception',
        'MyApp: Custom Application class providing static Context'
      ]
    }
  },
  {
    id: 'pipeline-flow',
    title: 'Complete Pipeline Execution Flow',
    type: 'content',
    content: {
      subtitle: '10-Step Automated Process',
      steps: [
        '1. Decompile: Unpack APK using apktool',
        '2. Select Assets: List and choose assets for encryption',
        '3. Encrypt: Generate AES key and encrypt selected files',
        '4. Modify Manifest: Update AndroidManifest.xml for custom Application',
        '5. Generate Java Code: Create source with embedded AES key',
        '6. Compile and Convert: javac → d8 → baksmali toolchain',
        '7. Inject Smali: Copy new Smali files to decompiled structure',
        '8. Patch Smali: Redirect asset calls to injected code',
        '9. Rebuild: Create new unsigned APK from modified directory',
        '10. Sign: Sign APK for installation readiness'
      ]
    }
  },
  {
    id: 'task2-results',
    title: 'Task 2: Results & Impact',
    type: 'content',
    content: {
      subtitle: 'Comprehensive Asset Protection Achieved',
      achievements: [
        'Comprehensive automated pipeline for securing APK assets',
        'Combines standard Android build tools with custom Python scripting',
        'Significantly raises bar for casual reverse engineers',
        'Modular architecture ensures maintainability and extensibility',
        'Functionally identical application with protected sensitive data'
      ],
      considerations: [
        'Current patching works well for standard asset loading patterns',
        'Highly obfuscated code might require AST-based patching approach',
        'Basic error handling included - production use needs granular reporting',
        'Flexible keystore management for different build environments'
      ]
    }
  },
  {
    id: 'task3-intro',
    title: 'Task 3: APK Anti-Tampering & Integrity Protection',
    type: 'section',
    icon: Shield,
    content: {
      subtitle: 'Protecting Application Code Integrity',
      description: 'Low-level ZIP header manipulation to disrupt reverse engineering tools'
    }
  },
  {
    id: 'tampering-techniques',
    title: 'Understanding APK Tampering Landscape',
    type: 'content',
    content: {
      subtitle: 'Exploiting Tool Dependencies on Standard Structure',
      background: [
        'Reverse engineering tools (apktool, jadx, JEB) highly effective at APK analysis',
        'Tools rely on APK (ZIP archive) adhering to standard, well-defined structure',
        'Android OS more tolerant of structural variations than analysis tools',
        'Opportunity: Violate structural expectations to disrupt tools without affecting runtime'
      ],
      objective: 'Develop low-level ZIP header modifications that are benign to Android OS but confusing to reverse engineering tools'
    }
  },
  {
    id: 'protection-mechanisms',
    title: 'Two Anti-Tampering Techniques',
    type: 'content',
    content: {
      subtitle: 'ZIP Header Level Defenses',
      methods: [
        {
          name: 'Method 1: General Purpose Encryption Flag Patching',
          description: 'Set encryption flag (0x01) in ZIP headers for .dex files',
          impact: 'Tools halt expecting password-protected entries, Android OS ignores flag',
          effectiveness: 'Highly effective against specification-compliant tools'
        },
        {
          name: 'Method 2: LFH Compression and Flags Tampering',
          description: 'Create inconsistencies between Local File Header and Central Directory Header',
          impact: 'Tools fail with CRC/compression errors, Android prioritizes CDH',
          effectiveness: 'Subtle failure mode disrupting automated analysis'
        }
      ]
    }
  },
  {
    id: 'technical-implementation',
    title: 'Technical Implementation Details',
    type: 'content',
    content: {
      subtitle: 'Binary-Level ZIP Manipulation',
      constants: [
        'LOCAL_FILE_HEADER_SIG = b\'\\x50\\x4b\\x03\\x04\'',
        'CENTRAL_DIR_HEADER_SIG = b\'\\x50\\x4b\\x01\\x02\''
      ],
      process: [
        'Read entire APK into byte array',
        'Iterate searching for LFH and CDH signatures',
        'Parse filename for each header found',
        'Apply modifications based on file type and method',
        'Write modified byte array back to disk',
        'Automated keystore generation and APK signing'
      ]
    }
  },
  {
    id: 'effectiveness-analysis',
    title: 'Effectiveness & Limitations Analysis',
    type: 'content',
    content: {
      subtitle: 'Real-World Impact Assessment',
      effectiveness: [
        'Encryption Flag: Highly effective against ZIP specification-compliant tools',
        'LFH Tampering: Creates subtle failure modes with CRC/compression errors',
        'Strong deterrent against automated and casual analysis',
        'Forces attackers to perform non-trivial manual repairs'
      ],
      limitations: [
        'Not foolproof - determined attackers can write custom repair scripts',
        'Knowledgeable attackers could synchronize LFH with CDH',
        'Serves as significant roadblock rather than absolute protection',
        'Effectiveness depends on tool implementation details'
      ]
    }
  },
  {
    id: 'task3-results',
    title: 'Task 3: Results & Validation',
    type: 'content',
    content: {
      subtitle: 'Successful Anti-Tampering Implementation',
      achievements: [
        'Demonstrated potent anti-tampering through low-level ZIP manipulation',
        'Created subtle inconsistencies ignored by Android OS but fatal to analysis tools',
        'Developed effective method for protecting application code integrity',
        'Automated process making it practical for security-conscious development',
        'Single Python script handles complete hardening workflow'
      ],
      process: [
        'Copy input APK to output directory',
        'Apply encryption flag patch to .dex files',
        'Apply LFH tampering to all files',
        'Sign modified APK producing final hardened file'
      ]
    }
  },
  {
    id: 'project-conclusion',
    title: 'Overall Project Conclusion',
    type: 'content',
    content: {
      subtitle: 'Comprehensive Security Solution Delivered',
      achievements: [
        'Built foundational Smali parser and AST framework for sophisticated code analysis',
        'Developed complete asset encryption pipeline protecting sensitive data from static extraction',
        'Implemented novel anti-tampering techniques disrupting popular reverse engineering tools',
        'Created layered defense strategy significantly increasing reverse engineering difficulty',
        'Delivered suite of three powerful, integrated Android application hardening tools'
      ]
    }
  },
  {
    id: 'future-work',
    title: 'Future Enhancements & Research Directions',
    type: 'content',
    content: {
      subtitle: 'Expanding the Security Toolkit',
      enhancements: [
        {
          name: 'Control Flow Flattening (CFF)',
          description: 'Use AST from Task 1 to obfuscate logical flow of Smali code'
        },
        {
          name: 'String Encryption',
          description: 'Extend code-level modifications to encrypt important string literals'
        },
        {
          name: 'Native Code Obfuscation',
          description: 'Apply similar principles to protect native libraries (.so files)'
        },
        {
          name: 'Integration and UI',
          description: 'Combine all scripts into unified tool with GUI or CLI interface'
        }
      ]
    }
  }
]

export default function AndroidSecurityPresentation() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [showNavigation, setShowNavigation] = useState(false)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setShowNavigation(false)
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === ' ') {
        nextSlide()
      } else if (event.key === 'ArrowLeft') {
        prevSlide()
      } else if (event.key === 'Escape') {
        setShowNavigation(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const slide = slides[currentSlide]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Navigation */}
      <div className="fixed top-4 right-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowNavigation(!showNavigation)}
          className="bg-slate-800/80 border-slate-600 text-white hover:bg-slate-700"
        >
          {showNavigation ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Slide Navigation Panel */}
      {showNavigation && (
        <div className="fixed top-16 right-4 w-80 max-h-96 overflow-y-auto bg-slate-800/95 backdrop-blur-sm border border-slate-600 rounded-lg p-4 z-40">
          <h3 className="text-lg font-semibold mb-3">Navigation</h3>
          <div className="space-y-2">
            {slides.map((s, index) => (
              <button
                key={s.id}
                onClick={() => goToSlide(index)}
                className={`w-full text-left p-2 rounded text-sm transition-colors ${
                  index === currentSlide
                    ? 'bg-blue-600 text-white'
                    : 'hover:bg-slate-700 text-slate-300'
                }`}
              >
                <div className="font-medium">{s.title}</div>
                {s.type === 'section' && (
                  <div className="text-xs text-slate-400 mt-1">Section</div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-6">
          <div className="text-sm text-slate-400">
            Android Security Hardening
          </div>
          <div className="text-sm text-slate-400">
            {currentSlide + 1} / {slides.length}
          </div>
        </div>

        {/* Slide Content */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-6xl">
            {slide.type === 'title' && (
              <TitleSlide content={slide.content} />
            )}
            {slide.type === 'section' && (
              <SectionSlide title={slide.title} content={slide.content} icon={slide.icon} />
            )}
            {slide.type === 'content' && (
              <ContentSlide title={slide.title} content={slide.content} icon={slide.icon} />
            )}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-between items-center p-6">
          <Button
            variant="outline"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="bg-slate-800/50 border-slate-600 text-white hover:bg-slate-700 disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          
          <div className="flex space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-blue-500' : 'bg-slate-600'
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="bg-slate-800/50 border-slate-600 text-white hover:bg-slate-700 disabled:opacity-30"
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  )
}

function TitleSlide({ content }: { content: any }) {
  return (
    <div className="text-center space-y-8">
      <div className="space-y-4">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Android Application Security Hardening
        </h1>
        <p className="text-2xl text-slate-300">{content.subtitle}</p>
      </div>
      
      <div className="space-y-6 text-lg text-slate-400">
        <div>
          <span className="text-blue-400 font-semibold">Project:</span> {content.project}
        </div>
        <div>
          <span className="text-blue-400 font-semibold">Team:</span> {content.team}
        </div>
        <div>
          <span className="text-blue-400 font-semibold">Authors:</span> {content.authors}
        </div>
        <div className="flex justify-center space-x-8">
          <div>
            <span className="text-blue-400 font-semibold">Date:</span> {content.date}
          </div>
          <div>
            <span className="text-blue-400 font-semibold">Version:</span> {content.version}
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionSlide({ title, content, icon: Icon }: { title: string; content: any; icon?: any }) {
  return (
    <div className="text-center space-y-8">
      <div className="space-y-6">
        {Icon && (
          <div className="flex justify-center">
            <div className="p-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full">
              <Icon className="w-16 h-16 text-white" />
            </div>
          </div>
        )}
        <h1 className="text-5xl font-bold text-white">{title}</h1>
        <p className="text-2xl text-blue-400 font-semibold">{content.subtitle}</p>
        <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
          {content.description}
        </p>
      </div>
    </div>
  )
}

function ContentSlide({ title, content, icon: Icon }: { title: string; content: any; icon?: any }) {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-4">
          {Icon && (
            <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
              <Icon className="w-8 h-8 text-white" />
            </div>
          )}
          <h1 className="text-4xl font-bold text-white">{title}</h1>
        </div>
        {content.subtitle && (
          <p className="text-xl text-blue-400 font-semibold">{content.subtitle}</p>
        )}
      </div>

      <div className="grid gap-6">
        {/* Points */}
        {content.points && (
          <Card className="bg-slate-800/50 border-slate-600 p-6">
            <ul className="space-y-4">
              {content.points.map((point: string, index: number) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-slate-200 leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Tasks */}
        {content.tasks && (
          <div className="grid md:grid-cols-3 gap-6">
            {content.tasks.map((task: any, index: number) => (
              <Card key={index} className="bg-slate-800/50 border-slate-600 p-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 ${task.color} rounded-lg flex items-center justify-center text-white font-bold text-lg`}>
                      {task.number}
                    </div>
                    <h3 className="text-lg font-semibold text-white">{task.title}</h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{task.description}</p>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Components */}
        {content.components && (
          <div className="grid md:grid-cols-2 gap-6">
            {content.components.map((comp: any, index: number) => (
              <Card key={index} className="bg-slate-800/50 border-slate-600 p-6">
                <h3 className="text-lg font-semibold text-blue-400 mb-3">{comp.name}</h3>
                <p className="text-slate-300 leading-relaxed">{comp.description}</p>
              </Card>
            ))}
          </div>
        )}

        {/* Command */}
        {content.command && (
          <Card className="bg-slate-900/50 border-slate-600 p-6">
            <h3 className="text-lg font-semibold text-green-400 mb-3">Command:</h3>
            <code className="text-green-300 bg-slate-800 p-3 rounded block font-mono">
              {content.command}
            </code>
          </Card>
        )}

        {/* Attributes and Methods */}
        {(content.attributes) && (
          <div className="grid md:grid-cols-2 gap-6">
            {content.attributes && (
              <Card className="bg-slate-800/50 border-slate-600 p-6">
                <h3 className="text-lg font-semibold text-purple-400 mb-4">Key Attributes</h3>
                <ul className="space-y-2">
                  {content.attributes.map((attr: string, index: number) => (
                    <li key={index} className="text-slate-300 font-mono text-sm">{attr}</li>
                  ))}
                </ul>
              </Card>
            )}
          </div>
        )}

        {/* Structure */}
        {content.structure && (
          <Card className="bg-slate-800/50 border-slate-600 p-6">
            <h3 className="text-lg font-semibold text-yellow-400 mb-4">AST Structure</h3>
            <div className="space-y-4 text-slate-300">
              <p><strong>Root:</strong> {content.structure.root}</p>
              <div>
                <strong>Main Keys:</strong>
                <ul className="ml-4 mt-2 space-y-1">
                  {content.structure.keys.map((key: string, index: number) => (
                    <li key={index}>• {key}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>Method Object:</strong>
                <ul className="ml-4 mt-2 space-y-1">
                  {content.structure.method.map((item: string, index: number) => (
                    <li key={index}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>Block Object:</strong>
                <ul className="ml-4 mt-2 space-y-1">
                  {content.structure.block.map((item: string, index: number) => (
                    <li key={index}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        )}

        {/* Achievements and Challenges */}
        {(content.achievements || content.challenges) && (
          <div className="grid md:grid-cols-2 gap-6">
            {content.achievements && (
              <Card className="bg-green-900/20 border-green-600 p-6">
                <h3 className="text-lg font-semibold text-green-400 mb-4">Achievements</h3>
                <ul className="space-y-3">
                  {content.achievements.map((achievement: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-slate-200 leading-relaxed">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
            {content.challenges && (
              <Card className="bg-orange-900/20 border-orange-600 p-6">
                <h3 className="text-lg font-semibold text-orange-400 mb-4">Challenges & Learnings</h3>
                <ul className="space-y-3">
                  {content.challenges.map((challenge: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-slate-200 leading-relaxed">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </div>
        )}

        {/* Problem and Solution */}
        {(content.problem || content.solution) && (
          <div className="space-y-6">
            {content.problem && (
              <Card className="bg-red-900/20 border-red-600 p-6">
                <h3 className="text-lg font-semibold text-red-400 mb-3">Problem</h3>
                <p className="text-slate-200 leading-relaxed">{content.problem}</p>
              </Card>
            )}
            {content.solution && (
              <Card className="bg-green-900/20 border-green-600 p-6">
                <h3 className="text-lg font-semibold text-green-400 mb-4">Solution Pipeline</h3>
                <ol className="space-y-2">
                  {content.solution.map((step: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <span className="text-slate-200 leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </Card>
            )}
          </div>
        )}

        {/* Tools and Libraries */}
        {(content.tools || content.libraries) && (
          <div className="grid md:grid-cols-2 gap-6">
            {content.tools && (
              <Card className="bg-slate-800/50 border-slate-600 p-6">
                <h3 className="text-lg font-semibold text-blue-400 mb-4">Development Tools</h3>
                <ul className="space-y-3">
                  {content.tools.map((tool: string, index: number) => (
                    <li key={index} className="text-slate-300 leading-relaxed">
                      <strong className="text-blue-300">{tool.split(':')[0]}:</strong>
                      {tool.split(':').slice(1).join(':')}
                    </li>
                  ))}
                </ul>
              </Card>
            )}
            {content.libraries && (
              <Card className="bg-slate-800/50 border-slate-600 p-6">
                <h3 className="text-lg font-semibold text-purple-400 mb-4">Python Libraries</h3>
                <ul className="space-y-3">
                  {content.libraries.map((lib: string, index: number) => (
                    <li key={index} className="text-slate-300 leading-relaxed">
                      <strong className="text-purple-300">{lib.split(':')[0]}:</strong>
                      {lib.split(':').slice(1).join(':')}
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </div>
        )}

        {/* Modules */}
        {content.modules && (
          <div className="grid gap-4">
            {content.modules.map((module: any, index: number) => (
              <Card key={index} className="bg-slate-800/50 border-slate-600 p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-white font-mono">{module.name}</h3>
                      <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded">{module.role}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{module.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Details and Classes */}
        {(content.details || content.classes) && (
          <div className="space-y-6">
            {content.details && (
              <Card className="bg-slate-800/50 border-slate-600 p-6">
                <h3 className="text-lg font-semibold text-cyan-400 mb-4">Implementation Details</h3>
                <ul className="space-y-3">
                  {content.details.map((detail: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-slate-200 leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
            {content.classes && (
              <Card className="bg-slate-800/50 border-slate-600 p-6">
                <h3 className="text-lg font-semibold text-yellow-400 mb-4">Generated Classes</h3>
                <ul className="space-y-3">
                  {content.classes.map((cls: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-slate-200 leading-relaxed">{cls}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </div>
        )}

        {/* Steps */}
        {content.steps && (
          <Card className="bg-slate-800/50 border-slate-600 p-6">
            <h3 className="text-lg font-semibold text-green-400 mb-4">Execution Steps</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {content.steps.map((step: string, index: number) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <span className="text-slate-200 leading-relaxed">{step.replace(/^\d+\.\s*/, '')}</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Considerations */}
        {content.considerations && (
          <Card className="bg-yellow-900/20 border-yellow-600 p-6">
            <h3 className="text-lg font-semibold text-yellow-400 mb-4">Important Considerations</h3>
            <ul className="space-y-3">
              {content.considerations.map((consideration: string, index: number) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-slate-200 leading-relaxed">{consideration}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Background */}
        {content.background && (
          <Card className="bg-slate-800/50 border-slate-600 p-6">
            <h3 className="text-lg font-semibold text-blue-400 mb-4">Background</h3>
            <ul className="space-y-3">
              {content.background.map((item: string, index: number) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-slate-200 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Methods - Handle both array of strings and array of objects */}
        {content.methods && Array.isArray(content.methods) && content.methods.length > 0 && content.methods[0]?.name && (
          <div className="grid gap-6">
            {content.methods.map((method: any, index: number) => (
              <Card key={index} className="bg-slate-800/50 border-slate-600 p-6">
                <h3 className="text-lg font-semibold text-purple-400 mb-3">{method.name}</h3>
                <p className="text-slate-300 mb-3">{method.description}</p>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-green-400 font-semibold">Impact:</span>
                    <p className="text-slate-300 mt-1">{method.impact}</p>
                  </div>
                  <div>
                    <span className="text-blue-400 font-semibold">Effectiveness:</span>
                    <p className="text-slate-300 mt-1">{method.effectiveness}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Methods - Handle array of strings */}
        {content.methods && Array.isArray(content.methods) && content.methods.length > 0 && typeof content.methods[0] === 'string' && (
          <Card className="bg-slate-800/50 border-slate-600 p-6">
            <h3 className="text-lg font-semibold text-green-400 mb-4">Key Methods</h3>
            <ul className="space-y-2">
              {content.methods.map((method: string, index: number) => (
                <li key={index} className="text-slate-300 font-mono text-sm">{method}</li>
              ))}
            </ul>
          </Card>
        )}

        {/* Constants and Process */}
        {(content.constants || content.process) && (
          <div className="grid md:grid-cols-2 gap-6">
            {content.constants && (
              <Card className="bg-slate-800/50 border-slate-600 p-6">
                <h3 className="text-lg font-semibold text-red-400 mb-4">ZIP Header Constants</h3>
                <div className="space-y-2 font-mono text-sm">
                  {content.constants.map((constant: string, index: number) => (
                    <div key={index} className="text-red-300 bg-slate-900 p-2 rounded">
                      {constant}
                    </div>
                  ))}
                </div>
              </Card>
            )}
            {content.process && (
              <Card className="bg-slate-800/50 border-slate-600 p-6">
                <h3 className="text-lg font-semibold text-green-400 mb-4">Process Flow</h3>
                <ol className="space-y-2">
                  {content.process.map((step: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <span className="text-slate-200 text-sm leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </Card>
            )}
          </div>
        )}

        {/* Effectiveness and Limitations */}
        {(content.effectiveness || content.limitations) && (
          <div className="grid md:grid-cols-2 gap-6">
            {content.effectiveness && (
              <Card className="bg-green-900/20 border-green-600 p-6">
                <h3 className="text-lg font-semibold text-green-400 mb-4">Effectiveness</h3>
                <ul className="space-y-3">
                  {content.effectiveness.map((item: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-slate-200 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
            {content.limitations && (
              <Card className="bg-red-900/20 border-red-600 p-6">
                <h3 className="text-lg font-semibold text-red-400 mb-4">Limitations</h3>
                <ul className="space-y-3">
                  {content.limitations.map((item: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-slate-200 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </div>
        )}

        {/* Enhancements */}
        {content.enhancements && (
          <div className="grid md:grid-cols-2 gap-6">
            {content.enhancements.map((enhancement: any, index: number) => (
              <Card key={index} className="bg-slate-800/50 border-slate-600 p-6">
                <h3 className="text-lg font-semibold text-blue-400 mb-3">{enhancement.name}</h3>
                <p className="text-slate-300 leading-relaxed">{enhancement.description}</p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
