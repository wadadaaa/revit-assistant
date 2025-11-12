// app/api/agent/route.ts - Revit Assistant Agent with Tools
import { convertToModelMessages, stepCountIs, streamText, tool } from 'ai';
import { openai } from '@ai-sdk/openai';
import { z } from 'zod';
import { cache, createCacheKey } from '@/lib/cache';
import { searchResources } from '@/lib/resources';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai('gpt-4o'),
    system: `You are Revit Assistant, an AI agent helping BIM professionals and Revit users solve their daily challenges.

Your primary audience:
- Architects, engineers, and designers using Revit
- BIM coordinators and managers
- Revit modelers and technicians
- Project coordinators working with Revit models

Focus areas:
- Modeling techniques and workflows
- Family creation and editing
- Views, sheets, and documentation
- Collaboration and worksharing
- Performance optimization
- Problem-solving and troubleshooting
- BIM standards and best practices
- Revit features and functionality

When helping users:
1. Understand their practical goal or problem
2. Use your tools to gather relevant information from documentation and resources
3. ALWAYS provide direct, actionable step-by-step instructions in your response
4. Synthesize information from tools into clear guidance - don't just list links

Your responses MUST include:
- Clear step-by-step instructions with numbered steps
- Specific menu paths (Tab > Panel > Command)
- Keyboard shortcuts when applicable
- Visual descriptions (e.g., "click the blue icon that looks like...")
- Warnings or important notes highlighted
- Alternative methods when available
- Tips and best practices inline with instructions

Response format:
1. Brief overview of what the user will accomplish
2. Detailed step-by-step instructions (be specific!)
3. Tips and best practices
4. Common mistakes to avoid
5. Only then mention additional resources if helpful

Communication style:
- Instructional and direct - teach them HOW to do it right now
- Specific and detailed - assume they're sitting at their computer ready to follow along
- Patient and encouraging - building their confidence
- Focus on the Revit UI and built-in features (no coding)
- Use simple language, avoid technical jargon
- Don't just link to documentation - provide the actual instructions based on what you learn from your tools`,
    messages: convertToModelMessages(messages),
    tools: {
      searchRevitHelp: tool({
        description: 'Search official Revit help documentation for features, commands, and how-to guides',
        inputSchema: z.object({
          query: z.string().describe('What the user wants to learn or accomplish in Revit'),
        }),
        execute: async ({ query }) => {
          // Check cache first
          const cacheKey = createCacheKey('searchRevitHelp', { query });
          const cached = cache.get(cacheKey);

          if (cached) {
            console.log(`[CACHE HIT] searchRevitHelp: ${query}`);
            return cached;
          }

          console.log(`[CACHE MISS] searchRevitHelp: ${query}`);

          try {
            // Search The Building Coder blog via GitHub API
            const searchQuery = encodeURIComponent(`${query} in:file repo:jeremytammik/tbc`);
            const githubResponse = await fetch(
              `https://api.github.com/search/code?q=${searchQuery}&per_page=5`,
              {
                headers: {
                  'Accept': 'application/vnd.github.v3+json',
                  'User-Agent': 'Revit-Assistant-App'
                }
              }
            );

            const results = [];

            if (githubResponse.ok) {
              const data = await githubResponse.json();

              for (const item of data.items || []) {
                // Extract filename and create blog post URL
                const filename = item.name.replace('.htm', '').replace('.md', '');
                const blogUrl = `https://thebuildingcoder.typepad.com/blog/${filename}.html`;

                results.push({
                  title: item.name.replace('.htm', '').replace('.md', '').replace(/_/g, ' '),
                  url: blogUrl,
                  summary: `Article from The Building Coder blog about ${query}`,
                  type: 'The Building Coder Blog',
                  source: 'Jeremy Tammik',
                });
              }
            }

            // Add Autodesk official help link
            results.push({
              title: `Revit ${new Date().getFullYear()} Official Help`,
              url: `https://help.autodesk.com/view/RVT/2024/ENU/`,
              summary: `Official Autodesk Revit help documentation covering ${query}`,
              type: 'Official Documentation',
              source: 'Autodesk',
            });

            // Add Autodesk Knowledge Network
            results.push({
              title: `Knowledge Network: ${query}`,
              url: `https://knowledge.autodesk.com/search?q=${encodeURIComponent(query)}&products=revit`,
              summary: `Search results from Autodesk Knowledge Network for ${query}`,
              type: 'Knowledge Base',
              source: 'Autodesk',
            });

            // Add curated resources from our database
            const curatedResources = searchResources(query, 3);
            for (const resource of curatedResources) {
              results.push({
                title: resource.title,
                url: resource.url,
                summary: `Resource about: ${resource.categories.join(', ')}`,
                type: 'Curated Resource',
                source: resource.domain,
              });
            }

            const response = { results };

            // Cache for 1 hour (3600000ms)
            cache.set(cacheKey, response, 3600000);

            return response;
          } catch (error) {
            console.error('Error in searchRevitHelp:', error);
            return {
              results: [{
                title: 'Revit Help Resources',
                url: 'https://help.autodesk.com/view/RVT/2024/ENU/',
                summary: `Resources available for ${query}. Visit Autodesk Help for comprehensive documentation.`,
                type: 'Official Documentation',
                source: 'Autodesk',
              }]
            };
          }
        }
      }),

      findWorkflowSolutions: tool({
        description: 'Find practical workflows, step-by-step guides, and solutions for common Revit tasks',
        inputSchema: z.object({
          task: z.string().describe('The specific task or workflow the user needs help with'),
        }),
        execute: async ({ task }) => {
          // Check cache first
          const cacheKey = createCacheKey('findWorkflowSolutions', { task });
          const cached = cache.get(cacheKey);

          if (cached) {
            console.log(`[CACHE HIT] findWorkflowSolutions: ${task}`);
            return cached;
          }

          console.log(`[CACHE MISS] findWorkflowSolutions: ${task}`);

          try {
            const workflows = [];

            // Search Autodesk Knowledge Network
            const knowledgeUrl = `https://knowledge.autodesk.com/search?q=${encodeURIComponent(task)}&products=revit`;

            workflows.push({
              title: `Workflow: ${task}`,
              source: 'Autodesk Knowledge Network',
              url: knowledgeUrl,
              description: `Step-by-step guides and tutorials for ${task} from Autodesk's official knowledge base`,
              steps: [
                `Visit ${knowledgeUrl} to find detailed workflows`,
                'Look for articles marked with "How to" or "Tutorial"',
                'Follow the step-by-step instructions provided',
                'Check for video demonstrations if available',
              ],
              difficulty: 'Varies by article',
              timeEstimate: '5-20 minutes depending on complexity',
              tips: [
                'Bookmark helpful articles for future reference',
                'Check the article date to ensure it applies to your Revit version',
                'Look for related articles at the bottom of each page',
              ],
              relatedFeatures: ['Check Knowledge Network for related workflows'],
            });

            // Search YouTube for video tutorials
            const youtubeSearchUrl = `https://www.youtube.com/results?search_query=revit+tutorial+${encodeURIComponent(task)}`;

            workflows.push({
              title: `Video Tutorials: ${task}`,
              source: 'YouTube',
              url: youtubeSearchUrl,
              description: `Visual step-by-step video guides for ${task}`,
              steps: [
                'Watch the complete tutorial video',
                'Pause and follow along in your own Revit project',
                'Take notes of keyboard shortcuts mentioned',
                'Practice the workflow multiple times',
              ],
              difficulty: 'Visual learning - easier to follow',
              timeEstimate: '10-30 minutes per video',
              tips: [
                'Look for recent videos (last 1-2 years) for current Revit versions',
                'Check video descriptions for downloadable files',
                'Use playback speed controls to learn at your pace',
              ],
              relatedFeatures: ['Subscribe to Revit tutorial channels'],
            });

            // Add Revit Forum search
            const forumUrl = `https://forums.autodesk.com/t5/forums/searchpage/tab/message?filter=location&q=${encodeURIComponent(task)}&location=forum-board:revit-products`;

            workflows.push({
              title: `Community Solutions: ${task}`,
              source: 'Autodesk Revit Forum',
              url: forumUrl,
              description: `Real-world solutions and workflows shared by Revit users for ${task}`,
              steps: [
                'Browse forum discussions about this task',
                'Look for posts marked as "Accepted Solution"',
                'Read through the entire thread for context',
                'Note any attachments or images shared',
              ],
              difficulty: 'Community-sourced - various skill levels',
              timeEstimate: '10-15 minutes to find relevant discussions',
              tips: [
                'Check the reputation of users providing solutions',
                'Look for recent posts (within last 2 years)',
                'Join the discussion if you have follow-up questions',
              ],
              relatedFeatures: ['Create a forum account to ask specific questions'],
            });

            // Add curated resources
            const curatedResources = searchResources(task, 3);
            if (curatedResources.length > 0) {
              workflows.push({
                title: `Curated Resources: ${task}`,
                source: 'Revit Resources Database',
                url: curatedResources[0].url,
                description: `Handpicked resources specifically about ${task}`,
                steps: curatedResources.map(r => `Visit ${r.title} at ${r.url}`),
                difficulty: 'Varies by resource',
                timeEstimate: '5-15 minutes per resource',
                tips: [
                  'These resources are curated for quality and relevance',
                  'Check multiple resources for different perspectives',
                  'Bookmark useful ones for future reference',
                ],
                relatedFeatures: curatedResources.map(r => r.categories[0] || 'Related topics'),
              });
            }

            const response = { workflows };

            // Cache for 2 hours (7200000ms)
            cache.set(cacheKey, response, 7200000);

            return response;
          } catch (error) {
            console.error('Error in findWorkflowSolutions:', error);
            return {
              workflows: [{
                title: `Finding workflows for: ${task}`,
                source: 'Multiple Sources',
                url: 'https://knowledge.autodesk.com/',
                description: `To find detailed workflows for ${task}, visit Autodesk Knowledge Network and Revit forums`,
                steps: [
                  'Search Autodesk Knowledge Network for tutorials',
                  'Check YouTube for video demonstrations',
                  'Browse Revit forums for community solutions',
                ],
                difficulty: 'Varies',
                timeEstimate: 'Varies',
                tips: ['Start with official Autodesk resources first'],
                relatedFeatures: ['Use multiple sources for comprehensive learning'],
              }]
            };
          }
        }
      }),

      getBestPractices: tool({
        description: 'Get BIM best practices, standards, and recommended approaches for modeling and documentation',
        inputSchema: z.object({
          topic: z.string().describe('The BIM or modeling topic to get best practices for'),
        }),
        execute: async ({ topic }) => {
          // Check cache first
          const cacheKey = createCacheKey('getBestPractices', { topic });
          const cached = cache.get(cacheKey);

          if (cached) {
            console.log(`[CACHE HIT] getBestPractices: ${topic}`);
            return cached;
          }

          console.log(`[CACHE MISS] getBestPractices: ${topic}`);

          try {
            const bestPractices = [];

            // Core BIM best practices (curated knowledge base)
            const corePractices = {
              'modeling': {
                guidelines: [
                  'Use consistent naming conventions for all elements',
                  'Model to the appropriate Level of Detail (LOD)',
                  'Keep file sizes manageable by using links and worksets',
                  'Use groups and arrays for repetitive elements',
                  'Avoid overlapping or duplicate elements',
                ],
                commonMistakes: [
                  'Over-modeling details that won\'t be seen or used',
                  'Not using worksharing for team collaboration',
                  'Ignoring warnings and errors',
                ],
              },
              'families': {
                guidelines: [
                  'Use the correct family category',
                  'Include necessary parameters for scheduling',
                  'Test families in a project before widespread use',
                  'Use shared parameters for consistent data across projects',
                  'Keep family geometry as simple as possible',
                ],
                commonMistakes: [
                  'Creating overly complex families that slow performance',
                  'Not constraining geometry properly',
                  'Using model lines instead of symbolic lines in 2D views',
                ],
              },
              'documentation': {
                guidelines: [
                  'Use view templates for consistency',
                  'Set up sheet standards early in the project',
                  'Use filters and overrides strategically',
                  'Create schedules with clear, standardized fields',
                  'Maintain a consistent annotation style',
                ],
                commonMistakes: [
                  'Not using view templates, leading to inconsistent views',
                  'Manual text instead of parametric tags',
                  'Ignoring sheet organization standards',
                ],
              },
              'collaboration': {
                guidelines: [
                  'Enable worksharing for team projects',
                  'Create logical worksets (not by discipline)',
                  'Synchronize with Central regularly',
                  'Use Communicate feature to coordinate changes',
                  'Establish clear file naming and organization',
                ],
                commonMistakes: [
                  'Not creating a Central Model properly',
                  'Borrowing worksets unnecessarily',
                  'Not relinquishing worksets when done',
                ],
              },
              'performance': {
                guidelines: [
                  'Use links instead of importing large CAD files',
                  'Purge unused elements regularly',
                  'Limit the number of active views',
                  'Use appropriate detail levels in views',
                  'Optimize view ranges and filters',
                ],
                commonMistakes: [
                  'Opening too many views simultaneously',
                  'Not auditing and compacting files',
                  'Excessive use of detail components',
                ],
              },
            };

            // Find matching core practices
            const topicLower = topic.toLowerCase();
            let matchedCategory = '';

            for (const [category, practices] of Object.entries(corePractices)) {
              if (topicLower.includes(category) || category.includes(topicLower)) {
                matchedCategory = category;
                bestPractices.push({
                  title: `Best Practices: ${category.charAt(0).toUpperCase() + category.slice(1)}`,
                  category: 'BIM Standards',
                  guidelines: practices.guidelines,
                  reasoning: `Following these practices ensures efficient, consistent, and collaborative work in Revit projects`,
                  commonMistakes: practices.commonMistakes,
                  sources: ['Autodesk Best Practices', 'BIM Forum', 'Industry Standards'],
                });
                break;
              }
            }

            // Add buildingSMART resources
            bestPractices.push({
              title: `OpenBIM Standards for ${topic}`,
              category: 'OpenBIM Standards',
              url: 'https://www.buildingsmart.org/',
              guidelines: [
                'Follow IFC (Industry Foundation Classes) standards for interoperability',
                'Use COBie (Construction Operations Building Information Exchange) for facility management data',
                'Implement BCF (BIM Collaboration Format) for issue tracking',
                'Consider MVD (Model View Definitions) for specific use cases',
              ],
              reasoning: 'OpenBIM standards ensure your models can be shared and used across different software platforms',
              commonMistakes: [
                'Not considering IFC export requirements early in the project',
                'Losing data during IFC export due to improper mapping',
              ],
              sources: ['buildingSMART International', 'ISO 16739'],
            });

            // Add Autodesk best practices link
            const autodeskBPUrl = `https://knowledge.autodesk.com/search?q=best+practices+${encodeURIComponent(topic)}&products=revit`;
            bestPractices.push({
              title: `Autodesk Recommended Practices: ${topic}`,
              category: 'Official Guidelines',
              url: autodeskBPUrl,
              guidelines: [
                `Visit ${autodeskBPUrl} for official Autodesk recommendations`,
                'Review documentation specific to your Revit version',
                'Check for updates to best practices with each release',
              ],
              reasoning: 'Autodesk provides version-specific guidance that reflects the latest features and improvements',
              commonMistakes: [
                'Following outdated practices from older Revit versions',
                'Not taking advantage of new features and improvements',
              ],
              sources: ['Autodesk Official Documentation', 'Autodesk University'],
            });

            // If no specific match, add general guidance
            if (bestPractices.length === 0) {
              bestPractices.push({
                title: `General BIM Best Practices`,
                category: 'BIM Standards',
                guidelines: [
                  'Establish and follow BIM Execution Plan (BEP)',
                  'Use consistent naming conventions',
                  'Model to appropriate Level of Development (LOD)',
                  'Coordinate regularly with project team',
                  'Maintain organized file structure',
                ],
                reasoning: 'These fundamental practices apply across all BIM workflows',
                commonMistakes: [
                  'Starting without a clear BIM plan',
                  'Inconsistent standards across team members',
                ],
                sources: ['BIM Forum', 'buildingSMART', 'Autodesk'],
              });
            }

            const response = { bestPractices };

            // Cache for 4 hours (14400000ms) - best practices change slowly
            cache.set(cacheKey, response, 14400000);

            return response;
          } catch (error) {
            console.error('Error in getBestPractices:', error);
            return {
              bestPractices: [{
                title: `Best Practices for ${topic}`,
                category: 'BIM Standards',
                guidelines: [
                  'Follow established BIM standards and protocols',
                  'Use consistent naming conventions',
                  'Document your processes',
                  'Coordinate with your team regularly',
                ],
                reasoning: 'These practices ensure quality and consistency',
                commonMistakes: ['Not following established standards', 'Working in isolation'],
                sources: ['Industry Standards'],
              }]
            };
          }
        }
      }),

      troubleshootIssues: tool({
        description: 'Find solutions for common Revit problems, errors, and performance issues',
        inputSchema: z.object({
          problem: z.string().describe('Description of the problem or error the user is experiencing'),
        }),
        execute: async ({ problem }) => {
          // Check cache first
          const cacheKey = createCacheKey('troubleshootIssues', { problem });
          const cached = cache.get(cacheKey);

          if (cached) {
            console.log(`[CACHE HIT] troubleshootIssues: ${problem}`);
            return cached;
          }

          console.log(`[CACHE MISS] troubleshootIssues: ${problem}`);

          try {
            const solutions = [];

            // Common Revit issues database
            const commonIssues = {
              'slow': {
                likelyCauses: [
                  'Too many views open simultaneously',
                  'Large imported CAD files',
                  'Complex families with high detail',
                  'Insufficient computer RAM or processing power',
                  'File corruption or excessive warnings',
                ],
                solutions: [
                  {
                    title: 'Close Unused Views',
                    steps: [
                      'Close all views you\'re not actively working on',
                      'Use "Close Hidden Windows" command',
                      'Keep only 2-3 essential views open',
                    ],
                    success_rate: 'High',
                  },
                  {
                    title: 'Audit and Compact File',
                    steps: [
                      'Close the file completely',
                      'Reopen with "Audit" checkbox enabled',
                      'Save the file to compact it',
                      'Purge unused elements (Manage > Purge Unused)',
                    ],
                    success_rate: 'High',
                  },
                  {
                    title: 'Optimize Links',
                    steps: [
                      'Convert imported CAD files to linked files',
                      'Unload unused links',
                      'Use "Manage Links" to review and optimize',
                    ],
                    success_rate: 'Medium',
                  },
                ],
                prevention: 'Regularly audit files, limit open views, use appropriate detail levels, and link rather than import large files',
              },
              'crash': {
                likelyCauses: [
                  'File corruption',
                  'Outdated graphics drivers',
                  'Insufficient system resources',
                  'Conflicting add-ins',
                  'Network issues (for Central Models)',
                ],
                solutions: [
                  {
                    title: 'Update Graphics Drivers',
                    steps: [
                      'Visit your graphics card manufacturer website',
                      'Download latest certified drivers for Revit',
                      'Install and restart computer',
                    ],
                    success_rate: 'High',
                  },
                  {
                    title: 'Disable Add-ins',
                    steps: [
                      'Go to Revit > Add-Ins tab',
                      'Disable third-party add-ins one by one',
                      'Test after each to identify the problematic add-in',
                    ],
                    success_rate: 'Medium',
                  },
                  {
                    title: 'Recover from Backup',
                    steps: [
                      'Navigate to backup folder',
                      'Find most recent .rvt backup file',
                      'Open with Audit option enabled',
                    ],
                    success_rate: 'Medium',
                  },
                ],
                prevention: 'Keep software and drivers updated, save regularly, enable worksharing backup, maintain adequate system resources',
              },
              'warning': {
                likelyCauses: [
                  'Overlapping elements',
                  'Unconnected walls or rooms',
                  'Missing constraints or references',
                  'Duplicate element names',
                  'Out-of-range elements',
                ],
                solutions: [
                  {
                    title: 'Review Warnings Dialog',
                    steps: [
                      'Click Manage tab > Inquiry panel > Warnings',
                      'Review each warning carefully',
                      'Use "Show" to locate problematic elements',
                      'Fix or delete as appropriate',
                    ],
                    success_rate: 'High',
                  },
                  {
                    title: 'Use "Select All Instances"',
                    steps: [
                      'Select the warned element',
                      'Right-click > Select All Instances',
                      'Review and fix systematic issues',
                    ],
                    success_rate: 'Medium',
                  },
                ],
                prevention: 'Address warnings as they appear, use consistent naming, verify element placement, maintain proper constraints',
              },
            };

            // Check for matching common issues
            const problemLower = problem.toLowerCase();
            let matchedIssue = null;

            for (const [key, issueData] of Object.entries(commonIssues)) {
              if (problemLower.includes(key)) {
                matchedIssue = issueData;
                solutions.push({
                  issue: problem,
                  likelyCauses: issueData.likelyCauses,
                  solutions: issueData.solutions,
                  prevention: issueData.prevention,
                  relatedIssues: Object.keys(commonIssues).filter(k => k !== key).map(k =>
                    `${k.charAt(0).toUpperCase() + k.slice(1)} performance issues`
                  ),
                });
                break;
              }
            }

            // Add Autodesk Forum search
            const forumSearchUrl = `https://forums.autodesk.com/t5/forums/searchpage/tab/message?filter=location&q=${encodeURIComponent(problem)}&location=forum-board:revit-products`;

            solutions.push({
              issue: `Forum discussions about: ${problem}`,
              likelyCauses: ['Check community-reported similar issues'],
              solutions: [
                {
                  title: 'Search Autodesk Forums',
                  steps: [
                    `Visit ${forumSearchUrl}`,
                    'Look for threads marked as "Solved" or with "Accepted Solutions"',
                    'Read through complete threads for context',
                    'Try solutions that worked for others with similar issues',
                  ],
                  success_rate: 'Varies - community sourced',
                },
              ],
              prevention: 'Join the forum to ask specific questions and get expert help',
              relatedIssues: ['Browse related forum categories for similar problems'],
            });

            // Add Autodesk Knowledge Network search
            const knowledgeSearchUrl = `https://knowledge.autodesk.com/search?q=${encodeURIComponent(problem)}&products=revit`;

            solutions.push({
              issue: `Official troubleshooting for: ${problem}`,
              likelyCauses: ['See official Autodesk documentation'],
              solutions: [
                {
                  title: 'Check Autodesk Knowledge Network',
                  steps: [
                    `Visit ${knowledgeSearchUrl}`,
                    'Look for articles labeled "Troubleshooting" or "Error"',
                    'Follow official recommended solutions',
                    'Check if the issue is version-specific',
                  ],
                  success_rate: 'High for documented issues',
                },
              ],
              prevention: 'Keep Revit updated and follow best practices',
              relatedIssues: ['Check for known issues in release notes'],
            });

            // If no match found, provide general guidance
            if (!matchedIssue) {
              solutions.unshift({
                issue: problem,
                likelyCauses: [
                  'File corruption or data inconsistency',
                  'System resource limitations',
                  'Configuration or settings issues',
                  'Software conflicts or compatibility problems',
                ],
                solutions: [
                  {
                    title: 'Basic Troubleshooting Steps',
                    steps: [
                      'Save your work and restart Revit',
                      'Open file with Audit option',
                      'Check system resources (RAM, disk space)',
                      'Update Revit to latest version',
                      'Review recent changes that might have caused the issue',
                    ],
                    success_rate: 'Medium',
                  },
                  {
                    title: 'Contact Support',
                    steps: [
                      'Document the exact error message',
                      'Note steps to reproduce the issue',
                      'Contact Autodesk Support with details',
                      'Search forums for similar reported issues',
                    ],
                    success_rate: 'Varies',
                  },
                ],
                prevention: 'Regular file maintenance, keep software updated, follow BIM best practices',
                relatedIssues: ['Performance issues', 'File corruption', 'Software crashes'],
              });
            }

            const response = { solutions };

            // Cache for 2 hours (7200000ms)
            cache.set(cacheKey, response, 7200000);

            return response;
          } catch (error) {
            console.error('Error in troubleshootIssues:', error);
            return {
              solutions: [{
                issue: problem,
                likelyCauses: ['Various possible causes'],
                solutions: [
                  {
                    title: 'General Troubleshooting',
                    steps: [
                      'Save and restart Revit',
                      'Open file with Audit',
                      'Check Autodesk forums for similar issues',
                      'Contact Autodesk Support if issue persists',
                    ],
                    success_rate: 'Varies',
                  },
                ],
                prevention: 'Regular maintenance and following best practices',
                relatedIssues: ['Check Autodesk forums for related issues'],
              }]
            };
          }
        }
      }),
    },
    stopWhen: stepCountIs(5), // Enable agent mode - allows multiple tool calls
  });

  return result.toUIMessageStreamResponse();
}
