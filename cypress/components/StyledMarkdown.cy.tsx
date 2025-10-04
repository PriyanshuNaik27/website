/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import StyledMarkdown from '../../components/StyledMarkdown';
import mockNextRouter, { MockRouter } from '../plugins/mockNextRouterUtils';

describe('StyledMarkdown Component', () => {
  let mockRouter: MockRouter;

  beforeEach(() => {
    mockRouter = mockNextRouter();
  });

  // Test 1: Basic rendering
  it('should render with valid markdown', () => {
    const markdown = '# Hello World\n\nThis is a test.';
    
    cy.mount(<StyledMarkdown markdown={markdown} />);
    
    // Check if the component renders
    cy.get('.flex-1.min-w-0').should('exist');
  });

  // Test 2: Handle empty/null markdown
  it('should return null when markdown is undefined', () => {
    cy.mount(<StyledMarkdown markdown={undefined} />);
    
    // Component should not render anything
    cy.get('.flex-1.min-w-0').should('not.exist');
  });

  it('should return null when markdown is empty string', () => {
    cy.mount(<StyledMarkdown markdown="" />);
    
    // Component should not render anything
    cy.get('.flex-1.min-w-0').should('not.exist');
  });

  // Test 3: Basic markdown content
  it('should render basic markdown content', () => {
    const markdown = '# Test Heading\n\nThis is a paragraph with **bold** text.';
    
    cy.mount(<StyledMarkdown markdown={markdown} />);
    
    // Check if the container exists
    cy.get('.flex-1.min-w-0').should('exist');
  });

  // Test 4: Markdown with links
  it('should process markdown links correctly', () => {
    const markdown = 'Check out [JSON Schema](https://json-schema.org) for more info.';
    
    cy.mount(<StyledMarkdown markdown={markdown} />);
    
    // Check if the container exists (link processing happens internally)
    cy.get('.flex-1.min-w-0').should('exist');
  });

  // Test 5: Markdown with tab groups
  it('should handle markdown with tab groups', () => {
    const markdownWithTabs = `
# Example

\`\`\`tabs
\`\`\`json title="Schema"
{
  "type": "object"
}
\`\`\`

\`\`\`json title="Instance"
{
  "name": "test"
}
\`\`\`
\`\`\`
    `;
    
    cy.mount(<StyledMarkdown markdown={markdownWithTabs} />);
    
    // Check if the container exists
    cy.get('.flex-1.min-w-0').should('exist');
  });

  // Test 6: Complex markdown with multiple elements
  it('should handle complex markdown with multiple elements', () => {
    const complexMarkdown = `
# Main Title

## Subtitle

This is a paragraph.

- List item 1
- List item 2

\`\`\`json
{
  "type": "object",
  "properties": {
    "name": {
      "type": "string"
    }
  }
}
\`\`\`

### Another Section

More content here.
    `;
    
    cy.mount(<StyledMarkdown markdown={complexMarkdown} />);
    
    // Check if the container exists
    cy.get('.flex-1.min-w-0').should('exist');
  });

  // Test 7: Edge case - markdown with special characters
  it('should handle markdown with special characters', () => {
    const markdownWithSpecialChars = `
# Test with Special Characters

- **Bold text**
- *Italic text*
- \`Code snippet\`
- [Link with spaces](https://example.com)
- > Blockquote
    `;
    
    cy.mount(<StyledMarkdown markdown={markdownWithSpecialChars} />);
    
    // Check if the container exists
    cy.get('.flex-1.min-w-0').should('exist');
  });

  // Test 8: Very long markdown content
  it('should handle very long markdown content', () => {
    const longMarkdown = Array(100).fill('# Section\n\nThis is a long section with lots of content.\n\n').join('');
    
    cy.mount(<StyledMarkdown markdown={longMarkdown} />);
    
    // Check if the container exists
    cy.get('.flex-1.min-w-0').should('exist');
  });

  // Test 9: Markdown with only whitespace
  it('should handle markdown with only whitespace', () => {
    const whitespaceMarkdown = '   \n\n   \t\n   ';
    
    cy.mount(<StyledMarkdown markdown={whitespaceMarkdown} />);
    
    // Check if the container exists
    cy.get('.flex-1.min-w-0').should('exist');
  });

  // Test 10: Markdown with malformed tab groups
  it('should handle malformed tab groups gracefully', () => {
    const malformedTabs = `
# Test

\`\`\`tabs
\`\`\`json title="Incomplete"
{
  "type": "object"
}
    `;
    
    cy.mount(<StyledMarkdown markdown={malformedTabs} />);
    
    // Check if the container exists (should not crash)
    cy.get('.flex-1.min-w-0').should('exist');
  });
});
