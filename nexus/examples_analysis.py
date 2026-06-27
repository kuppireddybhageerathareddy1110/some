#!/usr/bin/env python3
"""
NEXUS Examples: Analysis & Compression
Demonstrates data analysis and content compression.
"""

from nexus_core import ExecutionConfig, AnalysisAgent, CompressionAgent


def example_analysis():
    """Analyze structured data."""
    print("=" * 60)
    print("Example 1: Financial Report Analysis")
    print("=" * 60)
    
    # Sample financial data
    financial_data = """
    Q1 2025 Financial Report:
    
    Revenue: $4.2M (↑12% YoY)
    Operating Costs: $2.1M (↑8% YoY)
    Net Profit: $1.1M (↑18% YoY)
    
    Customer Acquisition Cost: $450
    Life-time Value: $8,500
    LTV/CAC Ratio: 19:1
    
    Churn Rate: 2.3%
    Retention Rate: 97.7%
    
    R&D Spend: 22% of revenue
    Marketing Spend: 18% of revenue
    
    Cash Position: $8.7M
    Debt: $1.2M
    Cash Runway: 18 months
    """
    
    config = ExecutionConfig(
        provider="groq",
        caveman_mode=True,
        temperature=0.5
    )
    
    agent = AnalysisAgent(config)
    result = agent.run(
        goal="Analyze financial health and provide strategic recommendations",
        data=financial_data
    )
    
    print(f"\n✓ Analysis complete ({result['tokens_used']['total']} tokens)")
    print(f"\n📊 Analysis Results:")
    print("-" * 60)
    print(result['analysis'])
    print("-" * 60)


def example_code_analysis():
    """Analyze code quality."""
    print("\n" + "=" * 60)
    print("Example 2: Code Quality Analysis")
    print("=" * 60)
    
    code_sample = """
    # Customer service API
    @app.route('/customers/<id>')
    def get_customer(id):
        customer = db.query('SELECT * FROM customers WHERE id = ' + str(id))
        if customer:
            return jsonify(customer)
        return None
    
    @app.route('/orders/<id>')
    def get_order(id):
        order = db.query('SELECT * FROM orders WHERE id = ' + id)
        return order
    
    def process_payment(amount, card_number, cvv):
        print(f'Processing ${amount} on {card_number}')
        result = payment_gateway.charge(amount, card_number, cvv)
        return result
    """
    
    config = ExecutionConfig(
        provider="groq",
        caveman_mode=True
    )
    
    agent = AnalysisAgent(config)
    result = agent.run(
        goal="Identify security issues, performance problems, and best practice violations",
        data=code_sample
    )
    
    print(f"\n✓ Code analysis complete")
    print(f"\n🔍 Issues Found:")
    print("-" * 60)
    print(result['analysis'])
    print("-" * 60)


def example_compression_levels():
    """Compare compression levels."""
    print("\n" + "=" * 60)
    print("Example 3: Compression Levels Comparison")
    print("=" * 60)
    
    original_text = """
    Artificial Intelligence has fundamentally transformed the landscape of modern technology.
    The integration of machine learning models into everyday applications has created unprecedented
    opportunities for innovation and efficiency improvements. From natural language processing to
    computer vision, these technologies are enabling organizations to accomplish tasks that were
    previously impossible or required significant human effort. The emergence of large language models
    in recent years has accelerated this transformation, providing accessible tools for developers
    to build intelligent applications. However, this rapid advancement also brings challenges related
    to ethical AI development, data privacy, and environmental sustainability, which researchers
    and practitioners must carefully consider when deploying these systems.
    """
    
    levels = ["light", "medium", "heavy"]
    
    config = ExecutionConfig(
        provider="groq",
        caveman_mode=True,
        temperature=0.3
    )
    
    agent = CompressionAgent(config)
    
    print(f"\nOriginal text: {len(original_text)} characters\n")
    
    results = {}
    for level in levels:
        result = agent.run(original_text, compression_level=level)
        results[level] = result
        
        print(f"📊 {level.upper()} Compression")
        print(f"   Size: {result['original_size']} → {result['compressed_size']} chars")
        print(f"   Ratio: {result['compression_ratio']}")
        print(f"   Text: {result['compressed_content'][:80]}...")
        print()


def example_code_compression():
    """Compress code."""
    print("\n" + "=" * 60)
    print("Example 4: Code Documentation Compression")
    print("=" * 60)
    
    documentation = """
    # User Authentication Module
    
    This module provides comprehensive user authentication functionality for the application.
    It handles user registration, login, logout, and password management operations.
    
    ## Features
    
    ### Registration
    The registration endpoint allows new users to create an account by providing their
    email address and password. The system validates the email format and enforces
    password complexity requirements (minimum 12 characters, must include uppercase,
    lowercase, numbers, and special characters).
    
    ### Login
    Users can log in using their email and password. Upon successful authentication,
    a JWT token is issued that expires after 24 hours. The token must be included
    in subsequent API requests in the Authorization header.
    
    ### Password Reset
    Forgot password functionality sends a secure reset link via email. This link
    contains a one-time-use token valid for 2 hours. Users can set a new password
    by clicking this link and submitting the form.
    """
    
    config = ExecutionConfig(
        provider="groq",
        caveman_mode=True,
        temperature=0.2
    )
    
    agent = CompressionAgent(config)
    result = agent.run(documentation, compression_level="heavy")
    
    print(f"\n📄 Original: {result['original_size']} characters")
    print(f"📄 Compressed: {result['compressed_size']} characters")
    print(f"📈 Reduction: {result['compression_ratio']}\n")
    
    print("Original:")
    print("-" * 60)
    print(documentation)
    print("-" * 60)
    print("\nCompressed:")
    print("-" * 60)
    print(result['compressed_content'])
    print("-" * 60)


def example_batch_compression():
    """Compress multiple documents."""
    print("\n" + "=" * 60)
    print("Example 5: Batch Compression")
    print("=" * 60)
    
    documents = {
        "api_docs.txt": "This is an API reference document containing detailed information about all endpoints...",
        "user_guide.txt": "The user guide provides comprehensive instructions on how to use the application...",
        "architecture.txt": "The system architecture consists of multiple microservices designed for scalability...",
        "changelog.txt": "Version 2.5.0: Added new features including authentication, fixed bugs in the UI..."
    }
    
    config = ExecutionConfig(
        provider="groq",
        caveman_mode=True
    )
    
    agent = CompressionAgent(config)
    
    total_original = 0
    total_compressed = 0
    
    print("\n📊 Compression Results:\n")
    
    for doc_name, doc_content in documents.items():
        result = agent.run(doc_content, compression_level="medium")
        
        total_original += result['original_size']
        total_compressed += result['compressed_size']
        
        print(f"  {doc_name}")
        print(f"    Original: {result['original_size']} → Compressed: {result['compressed_size']}")
        print(f"    Ratio: {result['compression_ratio']}\n")
    
    print(f"📈 Batch Summary")
    print(f"   Total original: {total_original} characters")
    print(f"   Total compressed: {total_compressed} characters")
    print(f"   Overall ratio: {total_compressed / total_original:.1%}")
    print(f"   Savings: {total_original - total_compressed} characters ({(1 - total_compressed/total_original):.1%})")


def example_real_world_analysis():
    """Real-world analysis with insights."""
    print("\n" + "=" * 60)
    print("Example 6: Real-World - Customer Churn Analysis")
    print("=" * 60)
    
    churn_data = """
    Q1 2025 Churn Analysis:
    
    Total Customers: 5,420
    Churned Customers: 126 (2.3%)
    
    Churn by Segment:
    - Enterprise: 0.5% (lowest churn)
    - Mid-Market: 1.8%
    - SMB: 4.2% (highest churn)
    - Startup: 3.5%
    
    Top Churn Reasons:
    1. Lack of needed features (38%)
    2. High pricing (24%)
    3. Poor support (18%)
    4. Switched to competitor (15%)
    5. Other (5%)
    
    Churn Indicators:
    - Support tickets decreased 5 days before churn
    - Login frequency dropped 70% in 2 weeks before churn
    - Feature usage declined steadily
    
    Retention Success Cases:
    - Personal outreach: 85% retention
    - Feature customization: 92% retention
    - Dedicated support: 88% retention
    """
    
    config = ExecutionConfig(
        provider="groq",
        caveman_mode=True,
        temperature=0.6
    )
    
    agent = AnalysisAgent(config)
    result = agent.run(
        goal="""Analyze churn data and provide:
        1. Root cause analysis
        2. Segment-specific retention strategies
        3. Early warning system indicators
        4. ROI projections for intervention programs""",
        data=churn_data
    )
    
    print(f"\n✓ Churn analysis complete ({result['tokens_used']['total']} tokens)")
    print(f"\n📊 Strategic Recommendations:")
    print("=" * 60)
    print(result['analysis'])
    print("=" * 60)


if __name__ == "__main__":
    print("\n")
    print("╔════════════════════════════════════════════════════════╗")
    print("║   NEXUS Analysis & Compression - Examples             ║")
    print("╚════════════════════════════════════════════════════════╝")
    
    try:
        example_analysis()
        example_code_analysis()
        example_compression_levels()
        example_code_compression()
        example_batch_compression()
        example_real_world_analysis()
        
        print("\n" + "=" * 60)
        print("✓ All examples completed!")
        print("=" * 60)
        
    except Exception as e:
        print(f"\n❌ Error: {e}")
        print("Make sure GROQ_API_KEY is set: export GROQ_API_KEY='your-key'")
